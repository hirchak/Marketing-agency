import { enquiryPaths, startingOptions, type EnquiryPath } from './enquiries';

export const emptyAnswers = {
  website: '', what_build: '', stage: '', friction: '', budget: '', email: '', telegram: '',
};

type Answers = typeof emptyAnswers;
export type EnquiryDrafts = Partial<Record<EnquiryPath, Answers>>;
const draftKey = 'faura-digital.fit-check.v2';
const legacyKey = 'faura-digital.fit-check.v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPath(value: unknown): value is EnquiryPath {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(enquiryPaths, value);
}

function readRecord(key: string) {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (isRecord(value)) return value;
  } catch { /* Corrupt or unavailable tab storage. */ }
}

function readAnswers(path: EnquiryPath, value: unknown): Answers | undefined {
  if (!isRecord(value)) return;
  const answers = { ...emptyAnswers };
  for (const key of Object.keys(answers) as (keyof Answers)[]) {
    const answer = value[key];
    if (typeof answer !== 'string') continue;
    if (key === 'what_build' && (path !== 'client' || !startingOptions.some(option => option.value === answer))) continue;
    answers[key] = answer;
  }
  if (Object.values(answers).some(Boolean)) return answers;
}

export function restoreDrafts(): { path: EnquiryPath; drafts: EnquiryDrafts } {
  const drafts: EnquiryDrafts = {};
  const saved = readRecord(draftKey);
  if (saved && isRecord(saved.drafts)) {
    for (const [path, value] of Object.entries(saved.drafts)) {
      if (!isPath(path)) continue;
      const answers = readAnswers(path, value);
      if (answers) drafts[path] = answers;
    }
    return { path: isPath(saved.path) ? saved.path : 'client', drafts };
  }
  const legacy = readRecord(legacyKey);
  if (legacy && isPath(legacy.path) && isRecord(legacy.answers)) {
    const answers = readAnswers(legacy.path, legacy.answers);
    if (answers) drafts[legacy.path] = answers;
    return { path: legacy.path, drafts };
  }
  return { path: 'client', drafts };
}

export function persistDrafts(path: EnquiryPath, drafts: EnquiryDrafts) {
  try {
    if (path === 'client' && !Object.values(drafts).some(answers => Object.values(answers).some(Boolean))) {
      sessionStorage.removeItem(draftKey);
    } else {
      sessionStorage.setItem(draftKey, JSON.stringify({ path, drafts }));
    }
    // Retire v1 only once its replacement has been saved successfully.
    sessionStorage.removeItem(legacyKey);
  } catch { /* All edits remain available in memory when storage is blocked or full. */ }
}
