import { useState, useEffect, useLayoutEffect, useRef, useCallback, useImperativeHandle } from 'react';
import { useI18n } from '../../lib/i18n';
import { enquiryPaths, startingOptions, type EnquiryPath } from '../../data/enquiries';
import { emptyAnswers, persistDrafts, restoreDrafts, type EnquiryDrafts } from '../../data/enquiryDrafts';
import styles from './LeadForm.module.css';
import { AmbientBackground } from '../ambient/DeferredAmbient';

// api/lead.ts quietly acknowledges submissions below this interval.
const minimumFillMs = 3000;
type DeliveryError = 'form_offline' | 'form_unavailable' | 'form_error';
type FieldErrors = Partial<Record<'what_build' | 'friction' | 'email', string>>;

export interface LeadFormHandle {
  selectPath: (path: EnquiryPath) => void;
  selectOffer: (offerName: string) => void;
}

export default function LeadForm({ ref: formHandle }: { ref: React.Ref<LeadFormHandle> }) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const [path, setPath] = useState<EnquiryPath>('client');
  const [drafts, setDrafts] = useState<EnquiryDrafts>({});
  const formData = drafts[path] ?? emptyAnswers;
  const [status, setStatus] = useState<'idle' | 'waiting' | 'submitting' | 'success' | 'error'>('idle');
  const busy = status === 'waiting' || status === 'submitting';
  const successRef = useRef<HTMLDivElement>(null);
  const deliveryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
    // The disabled Send button drops focus; the failed-delivery message takes it so it is read out.
    if (status === 'error') deliveryRef.current?.focus();
  }, [status]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const startedAt = useRef(0);
  const mountForm = useCallback((element: HTMLFormElement | null) => {
    if (element) startedAt.current = performance.now();
  }, []);
  const activeSubmission = useRef<AbortController | null>(null);
  const waitTimer = useRef<number | undefined>(undefined);
  const copyAttempt = useRef(0);
  const cancelPending = useCallback(() => {
    window.clearTimeout(waitTimer.current);
    activeSubmission.current?.abort();
    activeSubmission.current = null;
    copyAttempt.current++;
  }, []);
  useLayoutEffect(() => cancelPending, [cancelPending]);

  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [deliveryError, setDeliveryError] = useState<DeliveryError>('form_error');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'select'>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLTextAreaElement>(null);

  function openDraft(next: EnquiryPath) {
    cancelPending();
    setStatus('idle');
    setErrors({});
    setCopyState('idle');
    setPath(next);
  }
  // While a request is on its way, links only scroll to the form: aborting it could hide a delivered enquiry.
  function selectPath(next: EnquiryPath) {
    if (status === 'submitting') return;
    if (next !== path || status === 'success') openDraft(next);
  }

  function selectOffer(offerName: string) {
    if (status === 'submitting') return;
    openDraft('client');
    setDrafts(previous => ({
      ...previous,
      client: { ...(previous.client ?? emptyAnswers), what_build: offerName },
    }));
  }

  useImperativeHandle(formHandle, () => ({ selectPath, selectOffer }));

  useEffect(() => {
    const restored = restoreDrafts();
    setPath(restored.path);
    setDrafts(restored.drafts);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) persistDrafts(path, drafts);
  }, [ready, path, drafts]);

  useEffect(() => {
    if (copyState === 'select') {
      fallbackRef.current?.focus();
      fallbackRef.current?.select();
    }
  }, [copyState]);

  const answerText = [
    ['What brings you here?', enquiryPaths[path].label],
    [t('field_website'), formData.website],
    [t('field_what_build'), path === 'client' ? formData.what_build : ''],
    [enquiryPaths[path].prompt, formData.friction],
    [t('field_stage'), formData.stage], [t('field_budget'), formData.budget],
    [t('field_email'), formData.email], [t('field_telegram'), formData.telegram],
  ].filter(([, answer]) => answer).map(([label, answer]) => label + ': ' + answer).join('\n');

  async function copyAnswers() {
    const attempt = ++copyAttempt.current;
    try {
      await navigator.clipboard.writeText(answerText);
      if (copyAttempt.current === attempt) setCopyState('copied');
    } catch {
      if (copyAttempt.current === attempt) setCopyState('select');
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.currentTarget;
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setCopyState('idle');
    copyAttempt.current++;
    setDrafts(previous => ({
      ...previous,
      [path]: { ...(previous[path] ?? emptyAnswers), [name]: value },
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ready || activeSubmission.current) return;
    copyAttempt.current++;
    const fields = e.currentTarget.elements;
    const nextErrors: FieldErrors = {};
    if (path === 'client' && !formData.what_build) nextErrors.what_build = 'Choose a service or ask for a recommendation.';
    if (!formData.friction.trim()) nextErrors.friction = 'Add your enquiry';
    if (!(fields.namedItem('email') as HTMLInputElement).validity.valid) nextErrors.email = 'Check your email address';
    setErrors(nextErrors);
    setCopyState('idle');
    if (Object.keys(nextErrors).length) {
      setStatus('idle');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const hpExtra = new FormData(e.currentTarget).get('hp_extra') || '';
    const controller = new AbortController();
    activeSubmission.current = controller;

    async function sendWhenReady() {
      const remaining = minimumFillMs - (performance.now() - startedAt.current);
      if (remaining > 0) {
        setStatus('waiting');
        waitTimer.current = window.setTimeout(sendWhenReady, Math.ceil(remaining));
        return;
      }

      const timeout = window.setTimeout(() => controller.abort(), 15000);
      setStatus('submitting');
      try {
        const response = await fetch('/api/lead', {
          method: 'POST',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            what_build: path === 'client' ? formData.what_build : undefined,
            enquiry_type: enquiryPaths[path].label,
            hp_extra: hpExtra,
            fillTimeMs: Math.floor(performance.now() - startedAt.current),
          }),
        });
        const json = response.headers.get('content-type')?.includes('application/json');
        if (response.status === 400) {
          const error = await response.json().catch(() => null);
          controller.signal.throwIfAborted();
          setErrors(error?.field === 'friction' ? { friction: 'Add your enquiry' } : { email: 'Check your email address' });
          setStatus('idle');
          requestAnimationFrame(() => summaryRef.current?.focus());
          return;
        }
        const accepted = response.ok && json && (await response.json())?.success === true;
        controller.signal.throwIfAborted();
        if (accepted) {
          setDrafts(previous => {
            const remaining = { ...previous };
            delete remaining[path];
            return remaining;
          });
          setPath('client');
          setStatus('success');
        } else {
          setDeliveryError((!json || [404, 405, 501, 503].includes(response.status)) ? 'form_unavailable' : 'form_error');
          setStatus('error');
        }
      } catch (error) {
        if (activeSubmission.current !== controller) return;
        setDeliveryError(!controller.signal.aborted && (!navigator.onLine || error instanceof TypeError)
          ? 'form_offline' : 'form_error');
        setStatus('error');
      } finally {
        clearTimeout(timeout);
        if (activeSubmission.current === controller) activeSubmission.current = null;
      }
    }

    void sendWhenReady();
  };

  return (
    <section
      className={styles.section}
      id="lead"
      tabIndex={-1}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <AmbientBackground variant="lead" />
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t('lead_title')}</h2>
          <p className={styles.subtitle}>{t('lead_subtitle')}</p>
        </div>

        {status === 'success' ? (
          <div className={styles.success} role="status" aria-live="polite" ref={successRef} tabIndex={-1}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="23" stroke="var(--accent)" strokeWidth="2"/>
              <path d="M15 24L21 30L33 18" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p>{t('form_success')}</p>
            <button type="button" className={styles.submit} onClick={() => selectPath('client')}>
              Start another enquiry
            </button>
          </div>
        ) : (
          <form ref={mountForm} method="post" noValidate={ready} className={styles.form} onSubmit={handleSubmit} aria-busy={status === 'submitting'}>
            {/* Server HTML and the first client render keep this until the form is usable, so it also covers a bundle that fails to load. */}
            {!ready && (
              <div id="lead-script-notice" className={styles.feedback}>
                <p>Completing this form needs JavaScript. Enable it in your browser or reload the page, then fill in your answers.</p>
                <p><a href="#capabilities">Keep reading about our services</a></p>
              </div>
            )}
            <fieldset disabled={!ready || busy} className={styles.fields} aria-describedby={ready ? undefined : 'lead-script-notice'}>
              <legend className={styles.legend}>Enquiry details</legend>
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="lead-hp-extra">Leave this field empty</label>
                <input id="lead-hp-extra" type="text" name="hp_extra" tabIndex={-1} autoComplete="off" />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="lead-path">What brings you here?</label>
                <select id="lead-path" className={styles.select} value={path}
                  onChange={event => selectPath(event.target.value as EnquiryPath)}>
                  {Object.entries(enquiryPaths).map(([id, option]) => (
                    <option key={id} value={id}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lead-website">{t('field_website')}</label>
                  <input
                    id="lead-website"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder={t('field_website_placeholder')}
                    className={styles.input}
                    maxLength={300}
                  />
                </div>
                {path === 'client' && (
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="lead-service">{t('field_what_build')}</label>
                    <select
                      id="lead-service"
                      aria-invalid={errors.what_build ? true : undefined}
                      aria-describedby={errors.what_build ? "error-service" : undefined}
                      name="what_build"
                      value={formData.what_build}
                      onChange={handleChange}
                      className={styles.select}
                      required
                    >
                      <option value="" disabled>{t('field_what_build')}</option>
                      {startingOptions.map(({ value, labelKey }) => (
                        <option key={value} value={value}>{labelKey ? t(labelKey) : value}</option>
                      ))}
                    </select>
                    {errors.what_build && <p id="error-service" className={styles.fieldError}>{errors.what_build}</p>}
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="lead-task">{enquiryPaths[path].prompt}</label>
                <textarea
                  id="lead-task"
                  aria-invalid={errors.friction ? true : undefined}
                  aria-describedby={errors.friction ? "error-task" : undefined}
                  name="friction"
                  value={formData.friction}
                  onChange={handleChange}
                  className={styles.textarea}
                  rows={4}
                  maxLength={2000}
                  required
                />
                {errors.friction && <p id="error-task" className={styles.fieldError}>{errors.friction}</p>}
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lead-deadline">{t('field_stage')}</label>
                  <input
                    id="lead-deadline"
                    type="text"
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    placeholder={t('field_stage_placeholder')}
                    className={styles.input}
                    maxLength={160}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lead-budget">{t('field_budget')}</label>
                  <input
                    id="lead-budget"
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="EUR 1,000–5,000"
                    className={styles.input}
                    maxLength={160}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lead-email">{t('field_email')}</label>
                  <input
                    id="lead-email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    type="email"
                    name="email"
                    autoComplete="email"
                    pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('field_email_placeholder')}
                    className={styles.input}
                    maxLength={254}
                    required
                  />
                  {errors.email && <p id="error-email" className={styles.fieldError}>{errors.email}</p>}
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lead-telegram">{t('field_telegram')}</label>
                  <input
                    id="lead-telegram"
                    type="text"
                    name="telegram"
                    value={formData.telegram}
                    onChange={handleChange}
                    placeholder={t('field_telegram_placeholder')}
                    className={styles.input}
                    maxLength={64}
                  />
                </div>
              </div>
            </fieldset>

            {Object.values(errors).some(Boolean) && (
              <div ref={summaryRef} tabIndex={-1} role="alert" className={styles.feedback}>
                <strong>Check your enquiry details</strong>
                <ul>{Object.entries(errors).filter(([, message]) => message).map(([name, message]) => (
                  <li key={name}><a href={'#lead-' + ({ what_build: 'service', friction: 'task', email: 'email' }[name])}>{message}</a></li>
                ))}</ul>
              </div>
            )}

            <button type="submit" className={styles.submit} disabled={!ready || busy}>
              {status === 'submitting' ? (
                <>
                  <span className={styles.spinner} aria-hidden="true" />
                  <span>Sending…</span>
                </>
              ) : (
                t('btn_submit')
              )}
            </button>

            <p className={styles.note} role="status">
              {status === 'waiting' ? 'Your enquiry will be sent in a moment.' : t('form_note')}
            </p>

            {status === 'error' && (
              <div className={styles.feedback} ref={deliveryRef} tabIndex={-1}>
                <p role="status" aria-live="polite">{t(deliveryError)}</p>
                <button type="button" className={styles.copy} onClick={copyAnswers}>Copy my answers</button>
                <p role="status">{copyState === 'copied' ? 'Answers copied.' : copyState === 'select' ? 'Select and copy your answers below.' : ''}</p>
                {copyState === 'select' && <textarea ref={fallbackRef} className={styles.textarea} aria-label="Your answers" readOnly value={answerText} />}
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
