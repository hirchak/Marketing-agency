import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { agencies, hubUrl } from './src/data/network';
import { offerCategories } from './src/data/offers';
import { translations } from './src/data/translations';

const siteUrl = process.env.SITE_URL ?? 'https://faura-digital-products-agency.vercel.app';
const origin = new URL(siteUrl).origin;
const copy = translations.en;
// The capability names are the offer categories shown on the page.
const capabilities = offerCategories.map(category => category.title.en);
const stages = [copy.step_understand, copy.step_prioritize, copy.step_plan, copy.step_produce, copy.step_verify, copy.step_improve];

function publicMetadata(): Plugin {
  return {
    name: 'faura-public-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replaceAll('%SITE_URL%', origin),
    },
    generateBundle() {
      const files = {
        'robots.txt': `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`,
        'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc><lastmod>2026-12-03</lastmod></url>\n</urlset>\n`,
        'llms.txt': [
          '# Faura Digital', '', '> ' + copy.footer_tagline, '',
          '## On this page', '',
          `- [Capabilities](${origin}/#capabilities) — ${capabilities.join(', ')}`,
          `- [Method](${origin}/#method) — ${stages.join(', ')}`,
          `- [Help](${origin}/#help) — answers to common questions, each with a source on this page`,
          `- [Example](${origin}/#example) — a fictional review-queue example, not a real client`,
          `- [Enquiries](${origin}/#lead) — not open yet; this site collects no enquiries or contact details and publishes no prices`, '', '## Agencies', '',
          `- [Faura Agency](${hubUrl})`,
          ...agencies.filter(agency => agency.id !== 'digital').map(agency => `- [${agency.name}](${agency.url})`), '',
        ].join('\n'),
      };
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [react(), !isSsrBuild && publicMetadata()],
  ssr: { noExternal: ['gsap', '@gsap/react'] },
  build: { outDir: 'dist', sourcemap: false },
  server: { port: 3000 },
}));
