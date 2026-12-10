import { useRef } from 'react';
import { useI18n } from '../../lib/i18n';
import { offerCategories, type OfferCategory } from '../../data/offers';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './Capabilities.module.css';
import { AmbientBackground } from '../ambient/DeferredAmbient';

// Keep the published capability fragments, including the sources used by Help.
const capabilityPresentation = {
  'digital-products-ai': { id: 'cap-products', descKey: 'cap_products_desc', accent: true },
  websites: { id: 'cap-websites', descKey: 'cap_websites_desc', accent: false },
  'marketing-growth': { id: 'cap-marketing', descKey: 'cap_marketing_desc', accent: false },
  'media-content': { id: 'cap-media', descKey: 'cap_media_desc', accent: true },
} as const;

function CapabilityCard({ category, index }: { category: OfferCategory; index: number }) {
  const { t, lang } = useI18n();
  const capability = capabilityPresentation[category.id];
  const cardRef = useRef<HTMLElement>(null);
  const titleId = `capability-${index + 1}`;

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spotlight-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty('--spotlight-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  const resetSpotlight = () => {
    cardRef.current?.style.setProperty('--spotlight-x', '50%');
    cardRef.current?.style.setProperty('--spotlight-y', '50%');
  };

  return (
    <article
      ref={cardRef}
      id={capability.id}
      data-capability-card
      className={`${styles.card} ${capability.accent ? styles.accent : ''}`}
      aria-labelledby={titleId}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetSpotlight}
    >
      <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
      <h3 className={styles.cardTitle} id={titleId}>{category.title[lang]}</h3>
      <p className={styles.cardDesc}>{t(capability.descKey)}</p>
      <div className={styles.offerList}>
        <span className={styles.offerLabel}>{t('cap_offers_label')}</span>
        <div className={styles.offerChips}>
          {category.offers.map((offer) => (
            <a className={styles.offerChip} key={offer.id} href={`#${offer.id}`}>{offer.title[lang]}</a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Capabilities() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-capability-card]', {
        y: 42,
        duration: 0.72,
        stagger: { each: 0.08, from: 'start' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          once: true,
        },
      });
    });
    return () => media.revert();
  }, { scope: sectionRef });

  return (
    <section className={styles.section} id="capabilities" ref={sectionRef}>
      <AmbientBackground variant="services" />
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t('build_title')}</h2>
          <p className={styles.subtitle}>{t('build_subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {offerCategories.map((category, index) => (
            <CapabilityCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
