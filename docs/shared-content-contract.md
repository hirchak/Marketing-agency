# Faura network — shared content contract

**Version 1.3 · 2026-12-03 · canonical source: Faura Agency hub repository.** Copy this version as a static snapshot into each specialist repository; the hub owns shared wording, each specialist owns its detailed offer. Review changes against the owner-reviewed Faura Agencies brief (1 December 2026, sections 1–7), the Faura Agency brief and the ecosystem foundation/vision. No runtime dependency, shared API or automatic cross-repo publication.

## Records

Fields: stable ID (not a domain), public name, role, audience, capability tags, pigment, current site URL, contact anchor, former name, local-source locale and contact proof state. URLs are existing destinations, **not** a new domain approval or proof of availability. Local source evidence is distinct from live evidence.

| ID / public name | Role | Audience | Capability tags | Pigment |
|---|---|---|---|---|
| human / Faura Human | Personal development, professional identity, branding and creative work | Founders, creators, experts, artists, coaches, professionals | Individual development path, specialists and experiences, personal brand, content, creator community | clay |
| business / Faura Business | Discovery-led development and modernization of real-world businesses | Established, family, local and nature-based businesses | Strategy, operations, sales, teams/HR, technology, AI/automation, owner network | sap green |
| digital / Faura Digital | Digital products and venture building; technology/product department for the other agencies | Digital creators, founders, product and platform teams | Discovery, websites, SaaS, AI products, platforms, MVPs, launch/growth, specialist teams | indigo |
| impact / Faura Impact | Structure mission-driven projects and assemble support across agencies | NGOs, foundations, communities, public sector, education, ecology, culture | Project development, grants/support mapping, evaluation, communication, multidisciplinary teams | yellow ochre |

Hub: `hub` / **Faura Agency** · shared profile of the four agencies, not a fifth specialist department · https://faura-agency-collective.vercel.app/ · formerly 34ForFree7 · English · no own enquiry route; link to the closest specialist.

| ID | Existing site URL | Existing contact anchor | Former identity (context only) | Local locale | Contact proof state (M4 source audit) |
|---|---|---|---|---|---|
| human | https://faura-personal-growth-agency.vercel.app/ | `#fit-check` | Personal Growth & Brand Agency | en | informational — no confirmed intake |
| business | https://faura-business-growth-agency.vercel.app/ | `#fit-check` | Straightforward Agency | en | unverified — legacy email |
| digital | https://faura-digital-products-agency.vercel.app/ | `#lead` | SAV.AGENCY | en | unverified — server configuration needed |
| impact | https://faura-impact-projects-agency.vercel.app/ | `#contact` | Faura Impact | en | enquiry form — shared Faura inbox from `FAURA_LEADS_TO` |

Public names follow the brief, never former identities as primary names. Former names are internal historical context only; no technical identifier/domain rename by implication. TODO(founders): confirm final domains, language policy and enquiry destinations. Local locale is not a claim about the deployed site's language.

### Local route audit (2 December 2026)

Source snapshots: Human `6c75922` (`app/layout.tsx`, `app/page.tsx`: informational `#fit-check`); Business `ccf04f1` (`index.html`: `#fit-check`, mailto form; `js/app.js`: opens mail client); Digital `9127c91` (`index.html`, `src/App.tsx`, `src/components/sections/LeadForm.tsx`: renders `#lead`, posts to `/api/lead`; API requires Telegram configuration); Impact `0d665ef` (`index.html`: English, `#contact`, mailto). All four source anchors exist. Static HTTP checks cover the hub, Business, Impact and Digital entry shell; Human has no static HTML output and Digital needs its Vite runtime to render the anchor. No actual enquiries, browser runs or external destinations checked. All routes are retained; proof state stays in this internal record, not in public copy or booking claims.

## Shared wording and evidence

**Visitors never see internal status.** Across all five sites, keep former names, pending decisions, proof states and QA notes out of public copy, labels, metadata, alt and aria text; retain them in internal records only (a short Demo or Example label is allowed for fictional samples).

- **Relationship:** Faura Agency is the shared profile of four agencies in the Linkora concept. They cooperate as departments of one system, referring clients and opportunities according to expertise. Any agency can work with any ecosystem project. Specialists recruited from ecosystem projects may work independently, join temporary teams or join the core structure; each agency develops its own professional community.
- **Handoff:** start with the closest specialist, agree the task and who coordinates it; involve other agencies as needed. Digital clarifies/builds/tests technology solutions and may turn them into reusable products. Impact finds and evaluates projects and can involve other agencies for multidisciplinary support. This is a working model, not a claim of live shared CRM or existing staffed capacity.
- **Fund:** Faura is not run for profit. It can take commercial orders, but their purpose is to fill Linkora's fund (the general ecosystem fund divided among projects and directions), not to make profit. Selected projects may receive funding partnerships, barter, reduced-cost or pro bono cooperation. TODO(founders): fund form and income-transfer mechanism; no legal status, percentage, guarantee or actual transfer claim.
- **Separate:** MOTN is a distinct commercial agency made to earn money; MOTN OS is its separate internal founders-only system in development/testing, not connected to Platum or built on Operum. Neither is part of Faura.
- **Platform roles (intended model):** Platum — client relationships, tracking, lighter profiles and agency communities/tasks; Operum — intensive team work; Linkora — full free profile and community, linked from lighter profiles; Evolara — team learning. Shared certification is a future segmented ecosystem project: statuses express researched opinion, not proof, and people should check for themselves. TODO(founders): routing, integration details and certification criteria/form. Do not suggest these integrations already work.
- **Proof:** use `illustrative` for scenarios, `source-confirmed` for facts supported by the brief/source, `verified` only with dated evidence for the actual claim, and `unverified` otherwise. Unverified work is not a case study; never add fabricated outcomes, testimonials, team, capacity, prices or badges. Existing prices/terms remain unchanged pending TODO(founders): approval of their validity.

## Contact status and presentation

Use one of `informational` (section explains process, no intake), `unverified` (route exists in code but delivery not established), `unavailable` (known broken/missing), or `verified` (dated end-to-end delivery confirmed on authorized target). Record source/anchor evidence separately. A local HTTP 200 or anchor proves only navigation, not delivery. Keep an undecided existing URL and record its proof state internally; if known unavailable, do not offer it as a request CTA. Use neutral visitor-facing navigation such as “View Fit Check information” or “View contact details” rather than implying a successful booking or delivery. The hub must not accept enquiries itself.

## Reuse checklist

- Compact network list/cards: four equal entries, names and one-line roles from this contract; link to current URLs, record contact state internally. Agency cards can link to the site and a separate start section can link to its contact anchor. External new tabs use `rel="noopener noreferrer"` and announce new-tab action.
- Footer: “Part of the Faura network within Linkora”; use canonical names and link to hub/Linkora. Keep the MOTN and MOTN OS separation in internal documentation only; do not mention either in public Faura copy.
- Preserve each site's visual identity; pigment only for the corresponding agency, mix only for shared work; deep text on light pigment, never faint paint as text. On the hub keep equal order Human, Business, Digital, Impact.
- Review at 1440 and 390 px: no horizontal overflow; readable wrapped text; reachable links, visible keyboard focus and logical order; reduced-motion preference; route anchors and actual contact state; no unverified capacity/price/case claims. Check metadata against intended origin, and keep internal docs out of deployed files.

## Browser Help · protocol 1

Each site ships its own reviewed public catalogue and a byte-identical copy of the hub's pure provider port. Keep the site ID and locale fixed at the host. Review a new hub revision and copy it deliberately. Never ship this document, proof states or editorial notes as catalogue fields.

| Message | Public fields |
|---|---|
| Request | `version: 1`, `siteId`, `locale`, exact `question`, `passages[]` containing only approved `entryId`, `sourceId`, and verbatim `text`. |
| Response | `version: 1`, `status: answered / unsupported`, approved `entryId` or null, `sourceIds[]`, `providerId`, `model`, `isDemo`. Resolve answer text and links from that site's catalogue. |

Availability is explicit: Off, available, or unavailable with the reason for the selected route. Off is the initial mode on every page load. Demo runs in page memory on loopback only. Managed and own routes remain unavailable. The host previews the exact request and destination and requires confirmation. Changing the query or mode invalidates the preview. Neither the port nor its host accesses enquiry fields, cookies, analytics or persistent storage. The host only loads its own static catalogue. Questions, passages and provider choices never leave the page. A future draft that changes data requires separate human acceptance.

### Public FAQ snapshot · content revision 2026-12-03

`faq-content.json` is keyed by the tuple (siteId, locale, entry.id). Each bundle declares contract `1.3`. Its `roles` list contains the hub-owned role records (stable agency `id`, public `role`, content `revision`), all four in the hub and only the relevant record in a specialist. These records describe scope and do not add questions. Each local `entries[]` record contains a stable `id`, `revision`, `question`, curated search `aliases`, approved `answer` and one or more `sources` with stable `id`, public `heading`, same-page `anchor` and verbatim `passage`. Only these English records can supply Help answers.

On revision, compare specialist role records and contract snapshots with the hub. Check every source against the local visible passage and both reviewed briefs. Refresh static HTML disclosures alongside the JSON. React hosts render disclosures from their own bundle. Confirm that unsupported questions and ambiguous aliases cannot return a guessed answer.
