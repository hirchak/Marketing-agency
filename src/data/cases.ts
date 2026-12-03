import type { Language } from './translations';

type LocalizedText = Record<Language, string>;

interface CaseItem {
  id: string;
  title: string;
  type: LocalizedText;
  challenge: LocalizedText;
  result: LocalizedText;
  image: string;
  link: { href: string; label: LocalizedText };
}

// Source: this site's App, Pricing and LeadForm. TODO(founders): approve attribution
// and supporting evidence before adding external projects or client outcomes.
export const cases: CaseItem[] = [
  {
    id: 'faura-digital-site',
    title: 'Faura Digital',
    type: { en: 'Agency website' },
    challenge: { en: 'Help a visitor compare four service areas and bring a specific task to the studio.' },
    result: { en: 'The service catalogue shows the scope, price and timeline for each offer. Founders, creators and public-interest partners can describe their work through the same Fit Check.' },
    image: '/studio-site.jpg',
    link: {
      href: '#pricing',
      label: { en: 'Explore the service catalogue' },
    },
  },
];
