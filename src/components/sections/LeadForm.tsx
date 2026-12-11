import { useI18n } from '../../lib/i18n';
import { AmbientBackground } from '../ambient/DeferredAmbient';
import styles from './LeadForm.module.css';

// Founders (11 December 2026): until the final version this site has no forms and collects no contact details.
// The enquiry endpoint (api/lead.ts) stays in the repository, but nothing on the page calls it.
export default function LeadForm() {
  const { t } = useI18n();

  return (
    <section className={styles.section} id="lead" tabIndex={-1} aria-labelledby="lead-title">
      <AmbientBackground variant="lead" />
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title} id="lead-title">{t('lead_title')}</h2>
          <p className={styles.subtitle}>{t('lead_subtitle')}</p>
        </div>
        <p className={styles.notice}>
          In the meantime, read <a href="#example">the example</a>, see <a href="#method">how a product is developed</a> or <a href="#capabilities">what we build</a>.
        </p>
      </div>
    </section>
  );
}
