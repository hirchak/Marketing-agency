import { useState, useEffect, useRef } from 'react';
import { useI18n } from '../../lib/i18n';
import { TranslationKey } from '../../data/translations';
import { enquiryPaths, type EnquiryPath } from '../../data/enquiries';
import styles from './LeadForm.module.css';
import AmbientBackground from '../ambient/AmbientBackground';

const projectOptions: Array<{ value: string; labelKey: TranslationKey }> = [
  { value: 'Starter Website', labelKey: 'option_starter_website' },
  { value: 'Growth Audit', labelKey: 'option_growth_audit' },
  { value: 'AI Business System Discovery', labelKey: 'option_ai_discovery' },
  { value: 'Media and Content', labelKey: 'option_media_content' },
  { value: 'Recommendation needed', labelKey: 'option_not_sure' },
];

const emptyForm = {
  website: '',
  what_build: '',
  stage: '',
  friction: '',
  budget: '',
  email: '',
  telegram: '',
};

interface LeadFormProps {
  path: EnquiryPath;
  onPathChange: (path: EnquiryPath) => void;
}

export default function LeadForm({ path, onPathChange }: LeadFormProps) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.currentTarget;
    e.currentTarget.setCustomValidity('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;
    const task = e.currentTarget.elements.namedItem('friction') as HTMLTextAreaElement;
    if (!formData.friction.trim()) {
      task.setCustomValidity('Describe your project or contribution.');
      task.reportValidity();
      return;
    }
    setStatus('submitting');
    const honeypot = (new FormData(e.currentTarget).get('company') as string | null) || '';

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          what_build: path === 'client' ? formData.what_build : undefined,
          enquiry_type: enquiryPaths[path].label,
          company: honeypot,
        }),
      });

      if (response.ok && (await response.json())?.success === true) {
        setStatus('success');
        setFormData(emptyForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      className={styles.section}
      id="lead"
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
            <button type="button" className={styles.submit} onClick={() => setStatus('idle')}>
              Start another enquiry
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} aria-busy={status === 'submitting'}>
            <fieldset disabled={status === 'submitting'} className={styles.fields}>
              <legend className={styles.legend}>Enquiry details</legend>
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="lead-company">Company</label>
                <input id="lead-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="lead-path">What brings you here?</label>
                <select id="lead-path" className={styles.select} value={path}
                  onChange={(event) => onPathChange(event.target.value as EnquiryPath)}>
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
                      name="what_build"
                      value={formData.what_build}
                      onChange={handleChange}
                      className={styles.select}
                      required
                    >
                      <option value="" disabled>{t('field_what_build')}</option>
                      {['Discovery', 'Product strategy', 'Design', 'Development', 'Launch', 'Growth'].map((stage) => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                      {projectOptions.map((option) => (
                        <option key={option.value} value={option.value}>{t(option.labelKey)}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="lead-task">{enquiryPaths[path].prompt}</label>
                <textarea
                  id="lead-task"
                  name="friction"
                  value={formData.friction}
                  onChange={handleChange}
                  className={styles.textarea}
                  rows={4}
                  maxLength={2000}
                  required
                />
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

            <button type="submit" className={styles.submit} disabled={status === 'submitting'}>
              {status === 'submitting' ? (
                <>
                  <span className={styles.spinner} aria-hidden="true" />
                  <span>Sending…</span>
                </>
              ) : (
                t('btn_submit')
              )}
            </button>

            <p className={styles.note}>{t('form_note')}</p>

            {status === 'error' && (
              <p className={styles.error} role="alert">{t('form_error')}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
