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
