export type OfferLocale = 'en';
export type OfferCategoryId =
  | 'marketing-growth'
  | 'websites'
  | 'media-content'
  | 'digital-products-ai';

export type LocalizedText = Record<OfferLocale, string>;
export type LocalizedList = Record<OfferLocale, string[]>;

export interface OfferScopeSection {
  label: LocalizedText;
  items: LocalizedList;
}

export interface PricingOffer {
  id: string;
  category: OfferCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  price: LocalizedText;
  timeline: LocalizedText;
  suitableFor?: LocalizedList;
  scopes: OfferScopeSection[];
  outcome: LocalizedList;
  notes?: LocalizedList;
}

export interface OfferCategory {
  id: OfferCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  examplesLabel?: LocalizedText;
  examples?: LocalizedList;
  offers: PricingOffer[];
}

export interface PricingSectionCopy {
  kicker: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  timelineLabel: string;
  suitableForLabel: string;
  outcomeLabel: string;
  notesLabel: string;
  scopeSummary: string;
  categoryLabel: string;
  fitCheck: {
    eyebrow: string;
    title: string;
    description: string;
    clarifiesLabel: string;
    clarifies: string[];
    preparation: string;
    startingOptionsLabel: string;
    startingOptions: string[];
    cta: string;
  };
  conditions: {
    eyebrow: string;
    title: string;
    items: string[];
  };
}

// TODO(founders): confirm published commercial terms. Retain all existing prices, timelines and scopes until then.
const samePrice = (value: string): LocalizedText => ({ en: value });

const marketingGrowth: OfferCategory = {
  id: 'marketing-growth',
  title: { en: 'Marketing and Growth' },
  description: { en: 'We research the market and buyer, identify the main growth priority and prepare practical materials for implementation.' },
  offers: [
    {
      id: 'growth-audit',
      category: 'marketing-growth',
      title: { en: 'Growth Audit' },
      description: { en: 'A focused diagnosis of the market, offer, customer inquiry path and the points where potential clients are lost.' },
      price: samePrice('EUR 600–900'),
      timeline: { en: '5–7 working days' },
      scopes: [
        {
          label: { en: 'Diagnosis covers' },
          items: {
            en: [
              'The market and target buyer',
              'Current positioning and offer',
              'Customer inquiry path',
              'Follow-up process',
              'Funnel bottlenecks',
              'Points where potential clients are lost',
            ],
          },
        },
      ],
      outcome: { en: ['Bottleneck map', 'One priority growth hypothesis', 'Recommended actions', '30-day implementation plan'] },
      notes: { en: ['If a larger engagement begins within 30 days, the Growth Audit fee is credited toward that work.'] },
    },
    {
      id: 'strategy-sprint',
      category: 'marketing-growth',
      title: { en: 'Strategy Sprint' },
      description: { en: 'A deeper strategic engagement covering the market, audience, positioning, offer, messaging and funnel architecture.' },
      price: samePrice('EUR 1,500–3,500'),
      timeline: { en: '2–3 weeks' },
      scopes: [
        {
          label: { en: 'Engagement covers' },
          items: { en: ['Market segment', 'Target audience', 'Positioning', 'Offer structure', 'Customer journey', 'Message architecture', 'Funnel architecture', 'Launch priorities'] },
        },
      ],
      outcome: { en: ['Research and strategic findings', 'Defined positioning', 'Structured offer', 'Message architecture', 'Funnel structure', 'Prioritized launch plan', 'Implementation-ready system for marketing, content, sales or website production'] },
    },
    {
      id: 'optimization-partner',
      category: 'marketing-growth',
      title: { en: 'Optimization Partner' },
      description: { en: 'Ongoing work focused on one agreed business priority during each monthly cycle.' },
      price: { en: 'EUR 1,500–4,500 per month' },
      timeline: { en: 'Monthly engagement' },
      scopes: [
        {
          label: { en: 'Possible areas of work' },
          items: { en: ['Customer acquisition', 'Funnel optimization', 'Conversion improvement', 'Website improvements', 'Analytics', 'CRM and follow-up', 'Content systems', 'Operational improvements', 'Implementation support'] },
        },
      ],
      outcome: { en: ['Continuous implementation and improvement', 'Analytics and performance review', 'Practical production work', 'Founder-level strategic review', 'Next decisions based on real customer and business signals'] },
      notes: { en: ['The priority and measurement criteria are agreed at the beginning of each cycle.'] },
    },
  ],
};

const websites: OfferCategory = {
  id: 'websites',
  title: { en: 'Websites' },
  description: { en: 'Websites are designed around one clear customer action. Before designing the page, we examine the buyer, offer, market context, trust requirements and conversion path.' },
  offers: [
    {
      id: 'starter-website',
      category: 'websites',
      title: { en: 'Starter Website' },
      description: { en: 'A landing page or compact website with foundational analysis, clear messaging and a direct path to contact.' },
      price: samePrice('EUR 350–900'),
      timeline: { en: '5–12 working days' },
      suitableFor: { en: ['Experts', 'Small businesses', 'Events', 'New services', 'New product launches', 'Simple validation pages'] },
      scopes: [
        {
          label: { en: 'Work includes' },
          items: { en: ['Landing page or compact website', 'Basic offer and audience analysis', 'Website structure', 'Core website copy', 'Responsive design', 'Development', 'Basic SEO setup', 'Analytics connection', 'Clear contact or inquiry path', 'Launch and handoff'] },
        },
      ],
      outcome: { en: ['A responsive live website with clear messaging and a direct path from visitor attention to contact.'] },
      notes: { en: ['Marketing analysis is used internally during production. A separate strategy or research package is not included.'] },
    },
    {
      id: 'conversion-website',
      category: 'websites',
      title: { en: 'Conversion Website' },
      description: { en: 'A complete website with stronger positioning, a more developed offer and a deliberate journey from the first screen to an inquiry.' },
      price: samePrice('EUR 1,800–4,500'),
      timeline: { en: '2–4 weeks' },
      suitableFor: { en: ['Businesses that require stronger positioning, a more developed offer and a deliberate journey from the first screen to an inquiry'] },
      scopes: [
        {
          label: { en: 'Work includes' },
          items: { en: ['Market and audience research', 'Positioning clarification', 'Offer architecture', 'Message architecture', 'Customer journey', 'Website information architecture', 'Wireframes', 'Website copy', 'Visual design', 'Responsive development', 'CTA and form journey', 'Tracking plan', 'Conversion and mobile review', 'Launch and handoff'] },
        },
      ],
      outcome: { en: ['A complete live website supported by a compact marketing foundation that can also guide advertising, content, sales and future funnels.'] },
    },
  ],
};

const mediaContent: OfferCategory = {
  id: 'media-content',
  title: { en: 'Media and Content' },
  description: { en: 'We build a complete system from content strategy and ideas to production, publication, measurement and the next customer action. The objective is not disconnected posts, but a consistent system that develops reach, trust, demand and conversion.' },
  offers: [
    {
      id: 'content-channel-system',
      category: 'media-content',
      title: { en: 'Content and Channel System' },
      description: { en: 'A strategic and operational foundation for planning, producing, publishing and evaluating content consistently.' },
      price: { en: 'Defined after Fit Check' },
      timeline: { en: '2–3 weeks' },
      suitableFor: { en: ['Businesses, experts, personal brands and products that already have expertise but lack a structured content system'] },
      scopes: [
        {
          label: { en: 'Work includes' },
          items: { en: ['Audience definition', 'Business and communication goals', 'Platform priorities', 'Reach, trust and conversion roles', 'Content pillars', 'Recurring formats and series', 'Topic and idea system', 'CTA structure', 'Content workflow', 'Production responsibilities', 'Publishing calendar', 'Measurement framework'] },
        },
        {
          label: { en: 'Possible platforms' },
          items: { en: ['YouTube', 'Instagram', 'TikTok', 'Cross-platform content systems'] },
        },
      ],
      outcome: { en: ['A strategic and operational content foundation that the team can use to plan, produce, publish and evaluate content consistently.'] },
      notes: { en: ['Filming and full production of a content series are scoped separately.'] },
    },
    {
      id: 'video-production-sprint',
      category: 'media-content',
      title: { en: 'Video Production Sprint' },
      description: { en: 'A defined production cycle for a video series, episode, campaign, product or service launch, or a specific content initiative.' },
      price: { en: 'Defined after Fit Check' },
      timeline: { en: 'Defined after Fit Check' },
      suitableFor: { en: ['A short-form video series', 'A long-form episode', 'A campaign', 'A product launch', 'A service launch', 'A specific content initiative'] },
      scopes: [
        {
          label: { en: 'Work may include' },
          items: { en: ['Research', 'Creative direction', 'Content ideas', 'Content packaging', 'Scripts', 'Storyboards or shot structure', 'Production planning', 'Shoot plan', 'Crew coordination', 'Location coordination', 'Filming', 'Editing', 'Captions', 'Platform-specific adaptations', 'Publication package'] },
        },
      ],
      outcome: { en: ['A completed set of publication-ready video assets prepared for the selected platforms and business objective.'] },
      notes: { en: ['Production volume, formats, locations, crew, travel, talent, revision rounds, licensing and publication responsibilities are confirmed during scoping.'] },
    },
    {
      id: 'full-cycle-media-partner',
      category: 'media-content',
      title: { en: 'Full-Cycle Media Partner' },
      description: { en: 'An ongoing media and content system managed from planning to publication and learning.' },
      price: { en: 'Defined after Fit Check' },
      timeline: { en: 'Monthly engagement' },
      scopes: [
        {
          label: { en: 'Work may include' },
          items: { en: ['Monthly content planning', 'Research and ideation', 'Scripts', 'Production preparation', 'Filming', 'Editing', 'Platform adaptations', 'Publishing', 'Analytics', 'Monthly review', 'Next iteration based on real signals'] },
        },
      ],
      outcome: { en: ['A consistent monthly content and video cycle with clear responsibilities, production rhythm, publication process and continuous improvement.'] },
      notes: { en: ['Media spend, travel and external production costs are calculated separately.'] },
    },
  ],
};

const digitalProductsAi: OfferCategory = {
  id: 'digital-products-ai',
  title: { en: 'Digital Products and AI' },
  description: { en: 'We design the user journeys, roles, data, automation and operational logic before development begins.' },
  examplesLabel: { en: 'Possible solutions' },
  examples: { en: ['Bots', 'AI assistants', 'Automation systems', 'Dashboards', 'Client portals', 'Internal workspaces', 'Digital platforms', 'MVPs'] },
  offers: [
    {
      id: 'ai-business-system-discovery',
      category: 'digital-products-ai',
      title: { en: 'AI Business System Discovery' },
      description: { en: 'Required for products or processes involving AI, automation, private data, integrations or complex operational logic.' },
      price: samePrice('EUR 900–2,500'),
      timeline: { en: '1–2 weeks' },
      scopes: [
        {
          label: { en: 'Work includes' },
          items: { en: ['Business-process analysis', 'User and team roles', 'Priority user journeys', 'Data requirements', 'Automation opportunities', 'AI use cases', 'Operational checkpoints', 'Risks and dependencies', 'Technical direction', 'Implementation phases', 'First-build scope'] },
        },
      ],
      outcome: { en: ['System architecture', 'Priority scenarios', 'Risk assessment', 'Phased implementation roadmap', 'Precise scope for the first build stage', 'Clear basis for the investment decision'] },
    },
    {
      id: 'product-build',
      category: 'digital-products-ai',
      title: { en: 'Product Build' },
      description: { en: 'The build follows the architecture and priorities established during Discovery.' },
      price: { en: 'From EUR 2,500' },
      timeline: { en: 'Defined after Discovery' },
      scopes: [
        {
          label: { en: 'Possible products' },
          items: { en: ['Telegram or web bot', 'AI assistant', 'Analytics dashboard', 'Client portal', 'Internal workspace', 'Automation system', 'Community platform', 'Matching platform', 'Web application', 'MVP'] },
        },
        {
          label: { en: 'Work may include' },
          items: { en: ['Product and technical architecture', 'User journeys', 'Interface design', 'Frontend and backend development', 'Authentication and user roles', 'Database configuration', 'AI workflows', 'Automations', 'Integrations', 'Testing and verification', 'Deployment', 'Team handoff'] },
        },
      ],
      outcome: { en: ['A working digital product with configured user journeys, verified functionality, launch support and a plan for future iterations.'] },
      notes: { en: ['Product development is divided into stages with clear scope, checkpoints, responsibilities and approval points.'] },
    },
  ],
};

export const offerCategories: OfferCategory[] = [
  digitalProductsAi,
  websites,
  marketingGrowth,
  mediaContent,
];

export const offers: PricingOffer[] = offerCategories.flatMap((category) => category.offers);

export const pricingCopy: Record<OfferLocale, PricingSectionCopy> = {
  en: {
    kicker: 'Services and engagements',
    title: 'Services, pricing and working method',
    subtitle: 'Four connected service areas—from digital products and websites to growth diagnosis and media systems. Every engagement starts with a clear task and an agreed scope.',
    priceLabel: 'Price',
    timelineLabel: 'Timeline',
    suitableForLabel: 'Suitable for',
    outcomeLabel: 'Delivered result',
    notesLabel: 'Important',
    scopeSummary: 'Full scope and result',
    categoryLabel: 'Service area',
    fitCheck: {
      eyebrow: 'Starting process',
      title: 'Start with a 15–20 minute Fit Check',
      description: 'Every engagement begins with a focused Fit Check to clarify the task, desired result and most suitable next step.',
      clarifiesLabel: 'The Fit Check clarifies',
      clarifies: ['The business task', 'Desired result', 'Audience', 'Current situation', 'Main constraints', 'Deadline', 'Available budget', 'Suitable engagement', 'Recommended next step'],
      preparation: 'Before the conversation, provide a website or project link, relevant numbers or a short description of the current process.',
      startingOptionsLabel: 'Main starting options',
      startingOptions: ['Starter Website — EUR 350–900', 'Growth Audit — EUR 600–900', 'AI Business System Discovery — EUR 900–2,500', 'Media and Content — defined after Fit Check'],
      cta: 'View Fit Check',
    },
    conditions: {
      eyebrow: 'Conditions',
      title: 'Pricing and scope',
      items: [
        'All prices are starting ranges in EUR; final pricing depends on the agreed scope and complexity.',
        'Growth Audit fees can be credited toward a larger engagement started within 30 days.',
        'Starter Website does not include a separate strategy package.',
        'Media production is priced after the required platforms, formats, volume, locations and production team are defined.',
        'Media spend and third-party production expenses are separate.',
        'Product Build pricing starts from EUR 2,500, but its exact scope is defined after Discovery.',
        'Additional languages, integrations, advanced automation, ecommerce, custom backend development, extra production days and additional revision rounds can increase the scope.',
        'Specific results such as revenue, lead volume, rankings, reach or conversion improvement cannot be guaranteed without a separately agreed performance model.',
      ],
    },
  },
};
