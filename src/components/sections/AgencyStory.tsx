import { useRef } from 'react';
import type { Language } from '../../data/translations';
import { useI18n } from '../../lib/i18n';
import { gsap, useGSAP } from '../../lib/gsap';
import { AmbientBackground } from '../ambient/DeferredAmbient';
import styles from './AgencyStory.module.css';

interface AgencyStoryCopy {
  kicker: string;
  title: string;
  titleAccent: string;
  positioning: string;
  missionLabel: string;
  mission: string;
  audiencesLabel: string;
  audiencesTitle: string;
  audiences: string[];
  buildsLabel: string;
  buildsTitle: string;
  builds: string[];
  journeyLabel: string;
  journeyTitle: string;
  stages: Array<{ title: string; body: string }>;
  principleLabel: string;
  principle: string;
}

const copy: Record<Language, AgencyStoryCopy> = {
  en: {
    kicker: 'Faura Digital',
    title: 'People, ideas and technology.',
    titleAccent: 'Assembled to build useful things.',
    positioning: 'Faura Digital is a digital product, technology and venture agency that brings strong people together to build useful products, platforms, startups and new digital businesses.',
    missionLabel: 'Mission',
    mission: 'Find capable people and meaningful digital ideas, connect them into strong teams and help transform their potential into products that create real value.',
    audiencesLabel: 'Who it serves',
    audiencesTitle: 'For people building something useful',
    audiences: [
      'Founders and entrepreneurs',
      'Developers, AI builders and designers',
      'Product teams and companies',
      'Communities, NGOs and public institutions',
    ],
    buildsLabel: 'What we build',
    buildsTitle: 'From a first MVP to digital infrastructure',
    builds: [
      'Websites', 'SaaS products', 'AI products', 'Applications',
      'Platforms and marketplaces', 'Internal business tools',
      'Community platforms', 'Automation systems',
      'Digital services and MVPs', 'Experimental products',
      'Public-interest technology', 'New digital businesses',
    ],
    journeyLabel: 'Complete product journey',
    journeyTitle: 'Where does your product need help?',
    stages: [
      { title: 'Discovery', body: 'An interview guide and a problem brief: who needs the product, what they do today and which assumptions need testing.' },
      { title: 'Product strategy', body: 'A first-release scope: the user, the core promise, what to leave out and how to decide whether to build.' },
      { title: 'Design', body: 'A clickable prototype of the main journey, with interface states and a visual system the team can reuse.' },
      { title: 'Development', body: 'A working slice across the interface, API and data store, with permissions and failure recovery built into the flow.' },
      { title: 'Launch', body: 'A pilot checklist for onboarding, analytics and support, plus an owner for issues raised by early users.' },
      { title: 'Growth', body: 'A prioritized list of experiments based on where people get stuck, what brings them back and what they ask for next.' },
    ],
    principleLabel: 'Core principle',
    principle: 'Find good people. Find meaningful problems. Bring the right people together. Build useful things.',
  },
};

export default function AgencyStory() {
  const { lang } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const content = copy[lang];

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-agency-reveal]', {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.065,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    });

    return () => media.revert();
  }, { scope: sectionRef, dependencies: [lang], revertOnUpdate: true });

  return (
    <section className={styles.section} id="agency" ref={sectionRef} aria-labelledby="agency-title">
      <AmbientBackground variant="services" />
      <div className={styles.container}>
        <header className={styles.header}>
          <div data-agency-reveal>
            <span className={styles.kicker}>{content.kicker}</span>
            <h2 className={styles.title} id="agency-title">
              {content.title}
              <span>{content.titleAccent}</span>
            </h2>
          </div>
          <div className={styles.manifesto} data-agency-reveal>
            <p className={styles.positioning}>{content.positioning}</p>
            <div className={styles.mission}>
              <span>{content.missionLabel}</span>
              <p>{content.mission}</p>
            </div>
          </div>
        </header>

        <div className={styles.indexGrid}>
          <article className={styles.audiences} data-agency-reveal>
            <span className={styles.eyebrow}>{content.audiencesLabel}</span>
            <h3>{content.audiencesTitle}</h3>
            <ul>
              {content.audiences.map((audience) => <li key={audience}>{audience}</li>)}
            </ul>
          </article>

          <article className={styles.builds} data-agency-reveal>
            <span className={styles.eyebrow}>{content.buildsLabel}</span>
            <h3>{content.buildsTitle}</h3>
            <ul>
              {content.builds.map((product) => <li key={product}>{product}</li>)}
            </ul>
          </article>
        </div>

        <div className={styles.journey} data-agency-reveal>
          <div className={styles.journeyHeader}>
            <span className={styles.eyebrow}>{content.journeyLabel}</span>
            <h3>{content.journeyTitle}</h3>
          </div>
          <ol className={styles.stages}>
            {content.stages.map((stage, index) => (
              <li key={stage.title}>
                <span className={styles.stageNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h4>{stage.title}</h4>
                <p>{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <blockquote className={styles.principle} data-agency-reveal>
          <span>{content.principleLabel}</span>
          <p>{content.principle}</p>
        </blockquote>
      </div>
    </section>
  );
}
