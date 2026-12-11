import { useRef } from 'react';
import type { Language } from '../../data/translations';
import { useI18n } from '../../lib/i18n';
import { gsap, useGSAP } from '../../lib/gsap';
import { AmbientBackground } from '../ambient/DeferredAmbient';
import { agencies, hubUrl } from '../../data/network';
import styles from './Studio.module.css';

interface StudioCopy {
  kicker: string;
  title: string;
  titleAccent: string;
  intro: string;
  principles: Array<{
    label: string;
    title: string;
    body: string;
  }>;
  networkLabel: string;
  networkTitle: string;
  networkItems: Array<{
    title: string;
    body: string;
  }>;
  ecosystemLabel: string;
  ecosystemTitle: string;
  ecosystemBody: string;
}

const copy: Record<Language, StudioCopy> = {
  en: {
    kicker: 'Studio / Network / Ventures',
    title: 'Build with the studio.',
    titleAccent: 'Bring a skill or a problem.',
    intro: 'The studio can start a project of its own. A founder, a specialist, another Faura agency or a community can also bring a problem. We start by asking who faces it, what gets in their way and what they can already try.',
    principles: [
      {
        label: 'Creators',
        title: 'Contribute to a studio project',
        body: 'A skill you could bring to a future first test, and what you could do with it, such as interviewing users or building a prototype.',
      },
      {
        label: 'Founders',
        title: 'Develop a venture idea',
        body: 'Bring a prototype or an observation from users. Together we can assess the need, identify the riskiest assumption and decide whether to test it as a client project or explore a shared venture.',
      },
      {
        label: 'Public-interest partners',
        title: 'Shape a community tool',
        body: 'Describe a service that is hard for residents, staff or volunteers to use. Faura Impact can help identify a local partner while Digital scopes a prototype with the people affected.',
      },
    ],
    networkLabel: 'Studio practice',
    networkTitle: 'How people work together',
    networkItems: [
      { title: 'A team for the first test', body: 'A founder or someone who knows the field could help a product lead choose one task to test. Designers and developers could then build a prototype and try it with the people who face the problem.' },
      {
        title: 'Peer review for a tool or prototype',
        body: 'If you want feedback on something you are building, describe what someone can try and the question you would like a peer to help you answer.',
      },
      { title: 'A wider creator network', body: 'Linkora profiles could help collaborators discover each other. Platum could host agency groups and tasks, Operum focused team work and Evolara shared learning.' },
      { title: 'Working inside a business for a time', body: 'Members of different communities could work alongside a business owner for a time to improve how the business runs, or help start a new project. A team could learn on the job through Evolara or volunteer with Faura Impact on public-interest work.' },
      { title: 'Shared certification', body: 'Each project would set its own criteria. The team responsible for that certification segment would give its opinion based on research and experience. A status is not proof. Check the evidence for yourself.' },
      { title: 'Finding creators and projects', body: 'The studio looks for developers, product creators, designers, technical founders, AI specialists and early-stage prototypes. A person or a project could become a client, a partner, a team member or a joint project inside the ecosystem.' },
      { title: 'Learning Together', body: 'People learn through building real things together. The agency community could organise workshops, product-building sessions, hackathons, AI experiments or study groups. No dates or events are announced on this page.' },
      { title: 'Our own community', body: 'The agency could build a professional community of developers, AI builders, product designers, founders and data specialists. Members could share knowledge, review products, find co-founders and form teams.' },
      { title: 'A share in selected projects', body: 'Besides services, the agency could take part in selected projects through revenue share, equity, joint ventures or products it creates itself. Terms are agreed per project.' },
      { title: 'AI-native product development', body: 'Prototype with synthetic or permissioned data. Before sending information to a model, agree what can leave the product. Test outputs against examples and failure cases. A person reviews sensitive decisions and signs off before release.' },
    ],
    ecosystemLabel: 'Wider ecosystem',
    ecosystemTitle: 'One project, a team across agencies',
    ecosystemBody: 'If your request falls outside digital product work, we introduce you to the Faura agency that specialises in it. When a partner identifies a technology need, Faura Digital takes the product brief, brings in specialists and tests the solution with the people who will use it. A useful tool can then be adapted for other projects.',
  },
};

export default function Studio() {
  const { lang } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const content = copy[lang];

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-studio-reveal]', {
        y: 24,
        autoAlpha: 0,
        duration: 0.68,
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    });

    return () => media.revert();
  }, { scope: sectionRef, dependencies: [lang], revertOnUpdate: true });

  return (
    <section
      className={styles.section}
      id="studio"
      ref={sectionRef}
      aria-labelledby="studio-title"
    >
      <AmbientBackground variant="services" />

      <div className={styles.container}>
        <header className={styles.header}>
          <div data-studio-reveal>
            <span className={styles.kicker}>{content.kicker}</span>
            <h2 className={styles.title} id="studio-title">
              {content.title}
              <span>{content.titleAccent}</span>
            </h2>
          </div>
          <p className={styles.intro} data-studio-reveal>{content.intro}</p>
        </header>

        <ol className={styles.principles}>
          {content.principles.map(({ title, label, body }, index) => (
            <li className={styles.principle} data-studio-reveal key={title}>
              <div className={styles.principleMeta}>
                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.label}>{label}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>

        <div className={styles.network} data-studio-reveal>
          <header className={styles.networkHeader}>
            <span className={styles.ecosystemLabel}>{content.networkLabel}</span>
            <h3>{content.networkTitle}</h3>
          </header>
          <div className={styles.networkGrid}>
            {content.networkItems.map(({ title, body }) => (
              <article key={title}>
                <h4>{title}</h4>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.ecosystem} data-studio-reveal>
          <div className={styles.ecosystemMark}>
            <span className={styles.pulse} />
            <a href={hubUrl}><strong>Faura Agency</strong></a>
          </div>
          <div className={styles.ecosystemContent}>
            <span className={styles.ecosystemLabel}>{content.ecosystemLabel}</span>
            <h3>{content.ecosystemTitle}</h3>
            <div>
              <p>{content.ecosystemBody}</p>
              <ul className={styles.ecosystemPartners} aria-label={content.ecosystemLabel}>
                {agencies.map((agency) => (
                  <li key={agency.id}>
                    <a href={agency.url}>{agency.name}</a>
                    <span>{agency.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
