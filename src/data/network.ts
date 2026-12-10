// Shared content contract v1.2 (2026-12-02). TODO(founders): confirm final domains and language policy.
export const hubUrl = 'https://faura-agency-collective.vercel.app/';
export const linkoraUrl = 'https://linkora-landing.vercel.app/';

export const agencies = [
  { id: 'human', name: 'Faura Human', role: 'Founder positioning, storytelling and creative direction.', url: 'https://faura-personal-growth-agency.vercel.app/' },
  { id: 'business', name: 'Faura Business', role: 'Business models, sales and day-to-day operations.', url: 'https://faura-business-growth-agency.vercel.app/' },
  { id: 'digital', name: 'Faura Digital', role: 'Product discovery, design and engineering.', url: '#agency' },
  { id: 'impact', name: 'Faura Impact', role: 'Public-interest partnerships, institutions and funding opportunities.', url: 'https://faura-impact-projects-agency.vercel.app/' },
] as const;
