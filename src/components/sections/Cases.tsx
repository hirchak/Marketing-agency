import { useRef } from 'react';
import { useI18n } from '../../lib/i18n';
import { cases } from '../../data/cases';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './Cases.module.css';
import AmbientBackground from '../ambient/AmbientBackground';

export default function Cases() {
  const { t, lang } = useI18n();
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      gsap.set('[data-case-card]', { y: 0 });
      return;
    }

    gsap.from('[data-case-card]', {
      y: 54,
      duration: 0.82,
      stagger: 0.12,
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 70%',
        once: true,
      },
    });
  }, { scope: ref });

  return (
    <section className={styles.section} id="work" ref={ref}>
      <AmbientBackground variant="work" />
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.kicker}>{t('cases_kicker')}</span>
            <h2 className={styles.title}>{t('cases_title')}</h2>
          </div>
          <p className={styles.subtitle}>{t('cases_subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {cases.map((item) => (
            <article key={item.id} className={styles.card} data-case-card>
              <img src={item.image} alt="" width="960" height="600" loading="lazy" className={styles.thumbnail} />
              <div className={styles.cardContent}>
                <span className={styles.caseType}>{item.type[lang]}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.metaValue}>{item.challenge[lang]}</p>
                <details className={styles.details}>
                  <summary>{t('case_build')}</summary>
                  <p className={styles.metaValue}>{item.result[lang]}</p>
                  <a className={styles.liveLink} href={item.link.href}>{item.link.label[lang]}</a>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
