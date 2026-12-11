// Checks the built site (run `npm run build` first): final-build rules of 11 December 2026.
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const html = await readFile(resolve(dist, 'index.html'), 'utf8');
const llms = await readFile(resolve(dist, 'llms.txt'), 'utf8');
const assets = await readdir(resolve(dist, 'assets'));
const scripts = await Promise.all(assets.filter(f => f.endsWith('.js')).map(f => readFile(resolve(dist, 'assets', f), 'utf8')));
const failures = [];
const check = (ok, message) => { if (!ok) failures.push(message); };

const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? 'null');
check(ld, 'JSON-LD is missing');
const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

// Forms and contact collection are hidden until the final version.
check(!/<(form|input|textarea|select)\b/i.test(html), 'the page must have no form or input field');
check(!html.includes('api/lead') && !scripts.some(s => s.includes('/api/lead')), 'nothing on the page may call /api/lead');
check(!/mailto:/i.test(html + llms), 'no mailto link');
check(text.includes('Enquiries are not open yet'), 'the enquiries-not-open line is missing');

// Prices are hidden until the final version.
const priced = /\bEUR\b|€|\$\s?\d|\bUSD\b/i;
check(!priced.test(text), 'no price on the page');
check(!priced.test(llms), 'no price in llms.txt');
check(!/"offers"|"price"|priceCurrency/i.test(JSON.stringify(ld)), 'no price in JSON-LD');
check(text.includes('Scope and terms'), 'the scope-and-terms line is missing');

// Shared ecosystem lines (hub wording, contract section "Platform roles").
check(text.includes('A status is not proof. Check the evidence for yourself.'), 'the shared certification line is missing');
check(text.includes('learn on the job through Evolara or volunteer with Faura Impact'), 'the temporary-participation line is missing');

// Digital brief: Finding Creators, Learning Together, own community, project share.
for (const needle of ['client, a partner, a team member or a joint project', 'Learning Together', 'Our own community', 'revenue share, equity, joint ventures']) {
  check(text.includes(needle), `brief section missing: ${needle}`);
}

// Step 7: one labelled example, no input fields (the no-form check above covers the whole page).
const example = html.match(/<section[^>]*id="example"[\s\S]*?<\/section>/)?.[0] ?? '';
check(/<p[^>]*>Example<\/p>/.test(example), 'the example block needs a visible "Example" label');
check(example.includes('not a real client'), 'the example must say it is not a real client');
check(example.includes('collects nothing'), 'the example must say it collects nothing');

// Step 5: FAQ of 6-8 questions; every answer is backed by a verbatim passage of the visible page and an existing anchor.
const faq = JSON.parse(await readFile(resolve('public/faq-content.json'), 'utf8'));
check(faq.entries.length >= 6 && faq.entries.length <= 8, `FAQ must have 6-8 entries, has ${faq.entries.length}`);
const squash = value => value.replace(/\s+/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&');
const pageText = squash(text);
for (const entry of faq.entries) {
  for (const source of entry.sources) {
    check(pageText.includes(squash(source.passage)), `FAQ source "${source.id}" is not verbatim in the page`);
    check(html.includes(`id="${source.anchor.slice(1)}"`), `FAQ anchor ${source.anchor} does not exist`);
  }
}
const faqLd = ld['@graph'].find(node => node['@type'] === 'FAQPage');
check(faqLd?.mainEntity.length === faq.entries.length, 'FAQPage JSON-LD must list every FAQ entry');
check(/\/#help\)/.test(llms), 'llms.txt should link the Help section');

if (failures.length) {
  console.error(failures.map(f => '✗ ' + f).join('\n'));
  process.exit(1);
}
console.log('verify-site: all checks passed');
