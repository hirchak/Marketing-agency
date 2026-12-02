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
    type: { en: 'Agency website', uk: 'Сайт агенції', cs: 'Web agentury' },
    challenge: {
      en: 'Help a visitor compare four service areas and bring a specific task to the studio.',
      uk: 'Допомогти відвідувачу порівняти чотири напрями послуг і звернутися до студії з конкретним завданням.',
      cs: 'Pomoci návštěvníkům porovnat čtyři oblasti služeb a oslovit studio s konkrétním zadáním.',
    },
    result: {
      en: 'The service catalogue shows the scope, price and timeline for each offer. Founders, creators and public-interest partners can describe their work through the same Fit Check.',
      uk: 'Каталог показує обсяг, ціну й термін кожної пропозиції. Засновники, творці та громадські партнери можуть описати завдання через спільну форму Fit Check.',
      cs: 'Katalog uvádí rozsah, cenu a termín každé nabídky. Zakladatelé, tvůrci a veřejně prospěšní partneři mohou popsat svůj záměr přes společný Fit Check.',
    },
    image: '/studio-site.jpg',
    link: {
      href: '#pricing',
      label: { en: 'Explore the service catalogue', uk: 'Переглянути каталог послуг', cs: 'Prohlédnout katalog služeb' },
    },
  },
];
