import type { TranslationKey } from './translations';

// Digital brief: Finding Creators and Projects, Venture Studio, Useful Public Projects.
export const enquiryPaths = {
  client: {
    label: 'Client project',
    prompt: 'What should the product let someone do?',
  },
  creator: {
    label: 'Creator collaboration',
    prompt: 'What did you contribute to a recent project, and what kind of work interests you?',
  },
  founder: {
    label: 'Venture idea',
    prompt: 'Who has the problem? What have you tried, and where would a collaborator help?',
  },
  public: {
    label: 'Public-interest partnership',
    prompt: 'Who would use the service, and who could help test and maintain it?',
  },
} as const;

export type EnquiryPath = keyof typeof enquiryPaths;

export const startingOptions: Array<{ value: string; labelKey?: TranslationKey }> = [
  ...['Discovery', 'Product strategy', 'Design', 'Development', 'Launch', 'Growth'].map(value => ({ value })),
  { value: 'Starter Website', labelKey: 'option_starter_website' },
  { value: 'Growth Audit', labelKey: 'option_growth_audit' },
  { value: 'AI Business System Discovery', labelKey: 'option_ai_discovery' },
  { value: 'Media and Content', labelKey: 'option_media_content' },
  { value: 'Recommendation needed', labelKey: 'option_not_sure' },
];
