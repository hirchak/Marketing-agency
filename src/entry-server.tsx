import { renderToString } from 'react-dom/server';
import App from './App';
import { offerCategories } from './data/offers';
import { hubUrl } from './data/network';
import { translations } from './data/translations';
import guide from '../public/faq-content.json';

export function render() {
  return renderToString(<App />);
}

export function structuredData(url: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': url + '#organization',
        name: 'Faura Digital', url, description: translations.en.footer_tagline,
        parentOrganization: { '@id': hubUrl + '#organization' },
      },
      { '@type': 'WebSite', url, name: 'Faura Digital', inLanguage: 'en' },
      {
        '@type': 'FAQPage',
        mainEntity: guide.entries.map(({ question, answer }) => ({
          '@type': 'Question', name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
      {
        '@type': 'ItemList',
        itemListElement: offerCategories.flatMap(category => category.offers)
          .map((offer, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: {
              '@type': 'Service', name: offer.title.en, description: offer.description.en,
              provider: { '@id': url + '#organization' },
            },
          })),
      },
    ],
  };
}
