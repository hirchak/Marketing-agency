# Faura Digital — Current Implementation State

## M11–M15 review fixes — 4 December 2026

The hidden spam field is now `hp_extra` (it was `company`, a name Chrome fills from saved address profiles), and the endpoint refuses a filled one with 422, so the visitor sees «not confirmed» with the answers kept instead of a false «sent» that also deleted the draft. While a request is on its way, Studio and «Ask about …» links only scroll to the form instead of aborting a request the server may already have delivered; switching during the 3-second wait still cancels as M11 requires. After a failed send, focus moves to the delivery message so it is read out. Checked: `npm run check:api`, `npm run build`, `git diff --check`, and Chrome against the local preview with a mocked endpoint at 1440 and 390 px. Not checked: real browser autofill, Resend delivery, Safari, Firefox, phones.

## M15 · Fit Check before the app loads — 4 December 2026

While the form is not ready, Fit Check shows a short notice at the top of the form: completing it needs JavaScript, so enable it or reload, plus an ordinary “Keep reading about our services” link to `#capabilities`. The notice is part of the React tree and is tied to the existing `ready` flag, so it is in the server HTML and the first client render and disappears once drafts are restored (or storage turns out to be unavailable). While it shows, the disabled fieldset refers to it with `aria-describedby`. The form stays non-submittable before hydration. Nothing in the notice describes whether requests are open.

- Built HTML (`dist/index.html`): `#lead` contains the notice, a link whose target `id="capabilities"` exists once, a disabled fieldset and a disabled submit button.
- Chromium against the local preview, 1440 × 900 and 390 × 664: with JavaScript disabled and with JavaScript enabled but every `/assets/*.js` request aborted, the notice was visible, controls stayed disabled, there was one form and no horizontal overflow; the link moved to `#capabilities`. With session storage throwing on access, the app hydrated, the notice was gone and the controls were enabled.
- Hydrated (reduced motion, both widths): one form, no notice, no hydration warnings. Validation focused the summary. A founder draft survived reload, a mocked 503 showed “Requests are not open yet.” and kept the answers, and a retry with a mocked 200 showed the focused success message.
- Local checks passed: `npm run check:api`, `npm run build`, `git diff --check`. Hosted acceptance, Safari, Firefox and physical devices remain with Andrij.

## M14 · Studio participation routes — 4 December 2026

Studio's intro now says a project can start with the studio itself, a founder, a specialist, another Faura agency or a community, and that work starts from who faces the problem, what gets in their way and what they can already try. “A team for the first test” describes, conditionally, how a founder or domain specialist, a product lead and designers or developers could test one task with the people affected. The creator principle is now “Offer a skill for a project”. The former learning item became “Peer review for a tool or prototype” with its own “Propose a peer review” link. Both open the existing creator path, whose prompt now asks what to review or how the visitor could help test an idea, so no finished portfolio is needed. Founder and public-interest links are unchanged. No project, role, session, event or response time is advertised.

- Sources: `../../materials/brief.md` Finding Creators and Projects, Venture & Project Studio, Digital Creator Community, Learning Together, Flexible Team Model and Internal Role (lines 159–256, 298–317, 381–394). F5 and F7 boundaries kept: no cases, platform routes or branch rules.
- Built HTML: Studio has 4 `#lead` links (skill, venture idea, public need, peer review) and the new copy. The creator prompt renders after hydration. Both Help entries are unchanged and do not depend on Studio text.
- Chromium against the local preview at 1440 × 900 (reduced motion) and 390 × 664 (motion enabled): each link selected its path and reached `#lead`. Creator, founder and public drafts stayed separate across switches and reload. Keyboard Enter on “Propose a peer review” selected the creator path. Zero horizontal overflow. Switching via Studio during the 3-second wait sent 0 requests (1440 and 390 with reduced motion). The prompt label reads in capitals only because of CSS `text-transform: uppercase`; its text content matches the source.
- Local checks passed: `npm run check:api`, `npm run build`, `git diff --check`. Safari, Firefox, physical devices and hosted routing remain for final acceptance.

## M13 · Named services in Fit Check — 4 December 2026

Capability links use the catalogue offer IDs. The footer links each service area to its catalogue section. Each offer has an “Ask about” link that opens the client Fit Check with its published name in the editable `what_build` field. Selecting an offer updates the M12 client draft. Product Build still follows Discovery.

- In the built HTML with JavaScript disabled, all 10 capability links and all 4 footer links had exactly one matching target. All 3 sources across both Help answers resolved to their original passages. The 10 entries matched the catalogue in order, scope, price and timeline. All 4 published starting options matched. The form offered 18 distinct choices.
- In offline Chromium, followed Product Build at 1440 × 900 with reduced motion and Video Production Sprint at 390 × 844 with motion enabled. Enter focused the named card below the header. Tab and Enter opened its full scope, followed the enquiry link and reached the form selector. Both widths fit the viewport. The selection was editable, survived reload and appeared verbatim in the copied text and intercepted client POST. All three other enquiry types omitted `what_build` at each width.
- All 10 offer links selected the corresponding client option without submitting. Following a link after a simulated creator success preserved the client answers and the two other unfinished drafts. Changing offers during the waiting interval sent zero requests. Two delayed mock successes after changing offers (one client and one founder request) kept the original payloads and preserved the newly selected draft.
- Local checks passed with the installed dependencies: `npm run check:api`, `npm run build` and `git diff --check`. The browser checks used synthetic answers and mocked transport. Safari, Firefox, physical-device behaviour and hosted inbox delivery remain unverified for M13.

## M12 · Separate Fit Check drafts — 4 December 2026

Fit Check keeps the selected path and up to four drafts in this tab under `faura-digital.fit-check.v2`. Each draft has its own project and contact fields. Only client projects have a starting option. Studio links and the form selector use the same transition. A valid v1 draft imports into its recorded path. A failed v2 write leaves the v1 source available for the next reload. An accepted response clears the submitted draft and “Start another enquiry” opens the client form with any unfinished client answers.

Local verification used the prerendered build in Chromium with synthetic answers, intercepted clipboard writes and mocked POST responses.

- At 1440 × 900 and 390 × 664, filled all four paths via the selector and three Studio links. Switched back and reloaded. For each of the four HTTP 503 responses at each width, checked the exact POST fields, copy text and selected fallback. Only the client POST included `what_build`. After a public-interest HTTP 200 success, the three unfinished briefs survived restart and reload.
- Imported a v1 creator introduction. Switching to a public-interest project, revising it after a 503 and submitting it successfully preserved the introduction. Invalid JSON, unknown paths, an unknown starting option and non-string fields recovered. Blocking session storage still allowed editing two drafts, retrying and clearing only the accepted one. With writes blocked by quota, the original v1 client draft survived reload.
- The keyboard selector retained focus. Switching via Studio cleared validation and delivery feedback. A delayed clipboard completion left the next draft's status clear. Switching during the M11 wait sent zero requests. Switching while a request was in flight preserved both drafts when the mock later returned success. Repeated submission of a restored client draft sent one POST at 3003 ms and cleared the last draft.
- Local checks passed: `npm run check:api`, `npm run build`, `git diff --check`. Hosted routing and an authorised delivery to the shared inbox remain for final acceptance.

## M11 · Restored Fit Check draft — 4 December 2026

Fit Check validates before waiting out the remainder of the three-second interval. The wait is announced in the form. Changing the enquiry path or unmounting cancels a queued send. The 15-second request timeout starts at dispatch.

Offline Chromium, 1440 and 390 px, synthetic drafts and mocked responses. An immediate double submit plus Enter sent one request at 3002 ms. HTTP 503 showed “Requests are not open yet.” All seven answers stayed in the form and session storage and could be copied. A retry after the interval dispatched in under 1 ms. An immediate accepted submit after reload sent once at 3004 ms, cleared storage and focused the success status once. Starting another enquiry reset the clock (3002 ms at dispatch). Invalid input focused the summary, linked to the email field and sent nothing. Switching via Studio and unmounting during the wait each sent zero requests. A stalled request aborted 15005 ms after dispatch and retained the draft. On the prerendered build, a submit after a 1250 ms pause waited another 1716 ms and a normally paced enquiry dispatched in 43 ms. Hosted routing and actual inbox delivery still await authorised acceptance.

## Enquiry review — 4 December 2026

Starting another enquiry restarts the timer. Validation errors stay with their fields. The form and endpoint require a dotted email domain and identify the field to correct on HTTP 400. A filled `hp_extra` trap receives an honest 422 (the form shows «not confirmed» and keeps the answers; until 4 December the trap was named `company`, which browsers autofill); a missing, invalid or sub-three-second fill time receives a quiet 200 before delivery. The browser reports elapsed time. Resend’s daily quota is shared across projects. Server-side rate limiting and real inbox verification belong to final setup.

## Founder decisions 4 December 2026

This checkpoint supersedes earlier notes on public cases, launch languages, enquiry routing and current prices.

- **F1 · Enquiries.** On this site, the existing client, founder, creator and public-interest form posts to `/api/lead` (`api/lead.ts`). The server addresses the common inbox and identifies Faura Digital in the subject and body. For a valid human enquiry, delivery success requires a Resend acceptance ID. When requests are closed, the visitor keeps the fields and can copy their answers. Telegram notifications are deferred.
- **F2 · Services.** Prices and terms stay as published until MGS. All four agencies can offer the full range. See Studio’s cross-agency explanation.
- **F3–F4 · Identity and language.** Public pages, metadata, structured data and the reading guide use Faura branding. English is the only public language and the language selector is absent. Existing base URL settings remain for the later domain decision.
- **F5 · Public work.** Removed the portfolio section, its header/footer links and the workshop example. Method and its Help entry describe the six product stages. The screenshot is archived outside the public directory. TODO(founders): Own projects may become cases after MGS and VMS. Work samples approved after MGS must be labelled “Example”.
- **F6–F7 · Decisions recorded.** Faura is a Linkora project and contributes alongside other projects to a common fund supporting projects through Linkora. The legal form is deferred. Platform routes, certification criteria and community branches wait until the projects have been described on the platform. No integration or migration accompanies these decisions.

### For Andrij

Name one shared working inbox (`FAURA_LEADS_TO`) and configure the server-only `RESEND_API_KEY` on all five sites at the final integration stage. `FAURA_LEADS_FROM` overrides the default `Faura <leads@send.motn.systems>`. Verify the sender and one authorised delivery from each site to the same inbox, including the subject tag and reply address. Review prices after MGS, domains and translations at launch. AI remains off by default.

Local checks covered the closed form, retained input and clipboard, public text, metadata and `llms.txt` at 1440 × 900 and 390 × 664 in Chromium. The handler was also exercised without credentials and with a simulated Resend response. Actual inbox delivery and hosted routing still require acceptance.

## M8–M10 review — 4 December 2026

Printing opens the two Help answers along with the other main disclosures and restores their prior state afterwards. Both answers are legible in the local A4 PDF. The original footer caption supplies the Organization description and reading guide. The HTML head retains the previous search description. Demo previews the exact JSON request before confirmation, supports cancellation and shows the returned model with the answer.

Local checks passed: npm run check:api, npm run build, git diff --check, offline Chromium at 1440 × 900 and 390 × 664.

This is the technical snapshot for the current repository. When shared with ChatGPT, it serves as Stage 4 context and is intended to stand alone; it describes inspected source code, not live deployment or provider state.

## 1. Current product

Faura Digital is the English-language product and technology agency site. It describes the studio’s work for founders, creators, public-interest partners and the other Faura agencies. The public source uses the network’s Digital name, indigo pigment and existing technical origin.

## 2. Major capabilities

- The page assembles a hero, agency story, proof strip, four capability areas, working method, studio, case cards, pricing and lead form. Navigation and responsive menu behavior are implemented in the React app.
- Ten offers in four categories retain their published commercial copy. A single portfolio entry links to the catalogue on this site. The workshop booking journey and its proposed team are labelled Example.
- The current rendered site is English-only: the i18n provider fixes the locale to English. Ukrainian and Czech copy is preserved in unimported modules under `src/data/locales/`.
- The Fit Check form posts to `/api/lead`. The Vercel-style function validates the email, trims and length-caps every field (keeps the Telegram message under its 4096-character limit), drops submissions that fill a hidden honeypot field, and sends the lead to configured Telegram chats. It has no lead database or other durable storage. The form keeps a tab-local draft across reloads, offers copying on failure and clears the draft after an explicit acceptance. The source path is implemented, but successful provider delivery depends on server environment configuration and has not been checked live.
- The page has a skip link, an SVG favicon, an Apple touch icon, a 1200×630 share image, a static 404 and build-generated search metadata.
- The footer offers only the Fit Check as a contact path. The former `info@sav.agency` and `t.me/andrisav` links were removed on 2026-11-17: `sav.agency` has no mail server and its DNS points to a domain marketplace, and `@andrisav` does not resolve to a Telegram profile. A verified public contact still needs to be supplied.
- The page includes GSAP motion and ambient visual effects, with reduced-motion handling in the main section animations.

## 3. Technical foundation

The frontend is a React 19 single-page app written in TypeScript and built with Vite 8. It uses CSS Modules plus global styles, GSAP with `@gsap/react`, and three self-hosted Latin variable fonts. A server entry generates the HTML during the build and React hydrates it in the browser. `api/lead.ts` is a Node-style Vercel function and calls the Telegram Bot API using server-side `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_IDS` variables. This site has no authentication, database, CMS, or payment integration.

## 4. Useful code map

- `src/App.tsx` — page assembly, section order and main scroll animations.
- `src/components/sections/` — capability, story, method, cases, studio, pricing and lead-form UI.
- `src/data/offers.ts` and `src/data/cases.ts` — static offer and portfolio content.
- `src/lib/i18n.tsx` and `src/data/translations.ts` — English runtime. The other locales live in `src/data/locales/`.
- `api/lead.ts` — form validation, field limits, honeypot and Telegram notification endpoint. The client build type-checks `src/`; `npm run check:api` checks the handler.
- `public/` — favicon, touch icon, share image, static 404, Help catalogue and font files with their OFL licences. `vite.config.ts` uses `SITE_URL` for the canonical, share addresses, robots, sitemap and llms.txt. `scripts/prerender.mjs` writes the HTML and structured data using the same canonical.
- `src/styles/globals.css` — colour tokens. `--text-muted` is `#9A9AA4` (≥4.5:1 on the dark surfaces) and buttons with white labels use `--accent-fill` `#5546B7`; the brighter `--accent` `#9992FF` stays for marks and lines.
- `package.json` and `vite.config.ts` — existing `npm run dev`, `npm run build`, and `npm run preview` commands; Vite dev port is 3000.

## 5. Current limitations and decisions

- Public naming and network links follow the [dated hub contract](docs/shared-content-contract.md). Final domain and language policy remain founder decisions.
- Ukrainian and Czech localization data is present but runtime language selection is disabled by the current English-only implementation.
- Offers and portfolio entries are local static content; there is no CMS or application persistence. Lead intake relies on Telegram configuration and is not stored in this app.
- Provider environment, actual Vercel deployment, public-domain behavior and end-to-end lead delivery are unverified. Local source alone does not establish any of them.
- Hosting as observed on 2026-11-17 (rechecked the same evening after the Vercel projects were renamed): the Vercel project `faura-digital` (`prj_3clk6CmgsKMG6AdaSVe1seRmCWN9`) in team `andrij-projects` now lists `https://faura-digital-products-agency.vercel.app/` as its only domain; `marketing-agency-seven-theta.vercel.app` is no longer listed. Its latest production deployment dates from 15 August 2026 and serves the same build (identical asset hashes) as `https://sav-agency.vercel.app/` and `https://marketing-agency-dusky.vercel.app/`, matching local commit `1d14bb5`. Those two older addresses are not domains of `faura-digital` and most likely run from the repository owner's Vercel account. Sister sites should link to `faura-digital-products-agency.vercel.app`. Telegram configuration was not rechecked: an earlier check found no environment variables on `faura-digital`, in which case its lead form returns 503. That observation predates this brief-build branch.
- The npm v3 lockfile is tracked. Reproduce in a clean checkout with `npm ci` on Node 22.12+ (22.x).

## 6. Verification checkpoint

Reviewed 2026-09-24 at branch `main`, commit `1d14bb5` (`Make public site English only`), before this documentation update. The working tree already had an edited `README.md` and an untracked `AGENTS.md`; their Faura Digital introduction and project context were preserved and extended. This review inspected the page composition, locale provider and translation data, offers and cases, lead form and API handler, package/build configuration, current project instructions and README, relevant planning-document headings, and recent local history. No application build, test, browser session or deployment check was run for this documentation task. Individual styling details and live provider/deployment behavior were not reviewed. This checkpoint describes the implementation inspected at the stated commit; it does not imply verification of the later documentation changes containing this file.

### Partial update, 2026-11-17

Not a fresh full review. Full audit and refinement pass on branch `main` at commit `8e9097d`, working tree uncommitted at the time of writing. Inspected all components, styles, data, the lead function, build configuration and the live URLs. Verified: `npm run build` passes; `api/lead.ts` type-checks and its handler was exercised with mock requests (GET health, 405, missing/invalid/oversized email, honeypot, not configured, string body, HTML escaping, long input capped below 4096 characters, Telegram failure); the rendered page at 1440×900 and 390×844 has no console errors, failed requests or horizontal overflow; an automated scan found no text below WCAG AA contrast; keyboard skip link, mobile menu (open, Escape) and the form error path were checked in Chromium. Not verified: real Telegram delivery, the live deployment after these changes, Safari and Firefox. The public site still shows the previous build until these changes are committed and deployed.


### Brief build — 2 December 2026

Implemented and checked locally on 3 December 2026, branch `yurii/brief-build`, base `9127c91`.

| Milestone | Implementation | Evidence |
|---|---|---|
| M1 · done | Recovered the same project's lockfile and added a standalone API type-check. | Root package ranges and all 11 direct installed versions match. Fresh bundle and API type-check from copied source using the pre-existing packages in a temporary directory. Fresh install remains untested. |
| M2 · done | English Faura Digital identity, metadata, share assets, four agency roles and handoffs, hub and Linkora footer. | Contract v1.2 byte comparison; local anchors, canonical, responsive navigation and mobile keyboard. Existing public URLs retained from the hub snapshot. |
| M3 · done | Six stage deliverables, a fictional workshop journey and human review/data boundaries for AI. | Six rendered stages and Example label at both viewport sizes. |
| M4 · done | Client, creator, venture and public-interest briefs share the same form; the studio links select the relevant path. | All four intercepted payloads include the enquiry type; service choice only travels on client requests. |
| M5 · done | Existing `#lead` → `POST /api/lead` route. Form preserves input on failure and clears only on explicit acceptance. | Inline handler calls with mocked fetch: validation, honeypot, missing configuration, provider failures and positive acknowledgement. Browser exercised invalid inputs, error/retry, non-JSON and negative responses, focused success and reset. |
| M6 · done | Sourced in-house case, purpose of commercial orders, original terms. | Deep comparison to base for every category/offer in all three stored locales and all pricing copy except English CTA wording. Expanded the case and all ten offers in Chromium. |

**Case provenance.** The in-house case uses the local site’s own screenshot, catalogue and Fit Check. Its link opens the actual catalogue on the current page. Linkora’s URL is a network reference only. The previous external attribution, proprietary methodology and rollout claims lack corresponding evidence and were removed from the portfolio. No client results, live programs or case endorsements were established.

**Visual verification.** The production bundle was served by Python on loopback. Full-page scroll captures at 1440 and 390 px both reported zero hidden text elements and zero page errors. Both widths also passed anchor, overflow, internal-copy and reduced-motion checks. External requests including hosted fonts were blocked. No deployment, real lead or database migration was performed.

**Founder decisions.** Confirm final domain/language, commercial terms and any future case attributions; settle fund structure and transfer mechanics, platform routing and certification before publishing related claims. Current route proof state is unverified for real delivery.

**For Andrij.** In a clean authorized environment run `npm ci`, `npm run build` and `npm run check:api`. Check live destinations, loaded web fonts, Safari/Firefox and a permitted end-to-end enquiry on an isolated target. The current Telegram adapter requires server-only `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_IDS`. Later wire one shared Faura form and Resend endpoint via `send.motn.systems` with the founders’ recipient and API key in server env. There is no email adapter or migration to activate on this branch.

## AI foundation — 3 December 2026

- **M6 · Done.** Help settings at the section after Method use contract 1.3. Off searches locally. Demo is an explicit loopback-only choice with a cancellable preview of the exact request. It returns catalogue IDs under `demo / faura-catalogue-v1`. Managed and personal providers are unavailable. The choice and query live only in this page.
- **M7 · Done.** Two English questions cover products and the six-stage workshop example. Native disclosures link to the public source sections. The local JSON is the only searchable catalogue. The Help UI makes no enquiry or provider request.
- **Local verification.** npm run check:api and npm run build (Vite); git diff --check. Chromium at 1440 and 390: both questions in Off and Demo, citation targets and passages, unsupported price, ambiguous topic, cancellation, unavailable routes, missing catalogue, refresh to Off and zero horizontal overflow.
- **For Andrij.** Walk the two layouts on the reviewed preview, including keyboard and screen-reader use, Fit Check access and the source wording. Record acceptance for this site. No migration or environment variable is needed. Real managed/personal providers, credentials, limits and billing belong to final integration.

## Brief build — 3 December 2026 · extension M8–M10

| Card | Local result on `yurii/brief-build` |
|---|---|
| M8 · done | One prerendered English page, including its four capabilities, six stages, ten offers, Fit Check and two FAQs. React hydrates the same tree. One build origin supplies canonical and social addresses, robots, sitemap, llms.txt and the Digital organization. The parent identifier belongs to the hub. Chromium with and without JavaScript, the example.org override and the return to the default origin passed. All service names, summaries and FAQ answers match visible copy. |
| M9 · done | Four paths share a tab-local Fit Check draft. Validation focuses a linked summary. Offline, unavailable and refused/timed-out requests preserve the answers and offer copying. Tested a blocked request, mocked 404, 503, 502, a full 15-second stall and explicit acceptance at both sizes. Checked clipboard writing and the selectable fallback, reload, path switching, clear-on-success, static mobile navigation, menu focus/scroll lock/resize and the local 404. Chromium’s A4 PDF includes all ten offers and their expanded scopes. Disclosure state returns after printing. |
| M10 · done | The English bundle excludes the archived Ukrainian and Czech copy. The two ambient components load after paint with motion enabled. Reduced motion skips both chunks. Canvas visibility, keyboard focus, the dark palette, deferred section layout and system colour modes are handled locally. Help uses the hub’s human-readable Demo preview and the same provider module. Three Latin variable fonts with OFL licences load from the site. |

### Build and browser measurements

Vite 8.0.9, Node 22.14.0, same installed packages. The baseline was rebuilt from `f90541b`. Raw bytes come from the emitted files. Gzip figures sum Vite’s individually rounded chunk reports, in decimal kB.

| Client assets | Before, bytes / gzip kB | After, bytes / gzip kB |
|---|---:|---:|
| Initial JS, including shared React runtime | 439,444 / 146.80 | 381,751 / 128.13 |
| All bundled JS, including both ambient chunks | 439,444 / 146.80 | 388,610 / 130.62 |
| Initial CSS | 60,710 / 12.53 | 61,499 / 12.85 |
| All bundled CSS | 60,710 / 12.53 | 64,472 / 13.93 |
| Final index.html with head and body, raw bytes | 3,930 | 56,675 |

The two plain public Help scripts sit outside those Vite totals (12,976 → 13,056 raw bytes combined). The previous HTML requested 11 font weights across three families from two third-party hosts and shipped zero local font files. The new page loads three local WOFF2s (109,096 bytes total), with zero third-party requests. Historical remote font transfer size was not measured.

The final Chromium walkthrough covered 1440×900 and 390×664 with touch and keyboard. It also checked visible text at 320 px and 200% zoom, scrolled to every section heading and offer with motion enabled, expanded a scope, checked focus and Help on both layouts and inspected the screenshots. Zero horizontal overflow, page errors or hydration warnings. Reduced motion had zero active CSS animations and zero requests for either ambient chunk. More-contrast and forced-colour modes were exercised. An instrumented canvas paused off screen and on a simulated hidden-tab event, resumed when visible, and unmounted when the motion preference changed.

### Contrast

WCAG relative-luminance ratios below use the computed foreground and the brightest sampled background behind the text, including the rendered gradient. Each column gives the lower result from the motion and reduced-motion passes for that viewport. The animated card surface varies slightly over time.

| Foreground and surface | 1440 px | 390 px |
|---|---:|---:|
| Capability copy `#A1A1AA` on the indigo card | 4.80:1 | 6.21:1 |
| Mono accent label `#9992FF` on the card | 5.29:1 | 6.69:1 |
| Muted price label `#9A9AA4` on the offer | 6.92:1 | 7.02:1 |
| Placeholder `#9A9AA4` on the field | 6.72:1 | 6.83:1 |
| Hero accent `#9992FF` on its gradient | 7.16:1 | 6.23:1 |
| Fit Check subtitle `#A1A1AA` on the section | 7.04:1 | 6.79:1 |
| White submit label on indigo | 7.13:1 | 6.76:1 |
| Field border `#80808B` against the field | 4.80:1 | 4.87:1 |

The original 78% section opacity reduced the muted-text/elevated-surface pair to 3.41:1 when composited on `#0A0A0A`. Section movement now keeps full opacity. The original 11% white input border measured 1.33:1. The updated accent/focus colour on `#0A0A0A` measures 7.46:1. Completed method checks use the same dark/indigo pair in reverse. The pricing disclosure keeps its focus outline inside the clipped card.

### For Andrij

On an authorized hosted preview, check the prerendered response, the actual HTTP 404 page, social cards and the structured-data validator. With an approved destination and server-only `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_IDS`, verify one permitted end-to-end enquiry. Check a physical phone, screen readers, Safari printing and hosted Lighthouse. Local lead success and failures were browser mocks. AI defaults to Off and the labelled Demo runs only on loopback. No migration or provider setup accompanies these cards.

Founder decisions remain open for the shared inbox, prices and terms, Faura/MOTN identity, final domains/languages, external case permissions and AI-crawler policy.
