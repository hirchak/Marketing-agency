// Faura help contract 1.3. Pure catalogue lookup; no browser or transport dependencies.
export const demoProvider = Object.freeze({
  id: 'demo', label: 'Demo provider', model: 'faura-catalogue-v1', isDemo: true,
  destination: 'This browser tab',
});

export function resolveRoute(mode = 'off', hostname = '') {
  switch (mode) {
    case 'off': return { state: 'off', message: 'Search this guide without AI.' };
    case 'demo':
      return ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
        ? { state: 'available', provider: demoProvider }
        : { state: 'unavailable', message: 'Demo is available in local preview only.' };
    case 'managed': return { state: 'unavailable', message: 'Our AI is unavailable.' };
    case 'own': return { state: 'unavailable', message: 'Your key, account or private model is unavailable.' };
    default: return { state: 'unavailable', message: 'This provider is unavailable.' };
  }
}

function normalized(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function readCatalogue(data, siteId, locale) {
  const hasText = value => typeof value === 'string' && value.trim().length > 0;
  const validSource = source => source && hasText(source.id) && /^[a-z][a-z0-9-]*$/i.test(source.id)
    && /^#[a-z][a-z0-9-]*$/i.test(source.anchor) && hasText(source.heading) && hasText(source.passage);
  const validEntry = entry => entry && hasText(entry.id) && hasText(entry.question) && hasText(entry.answer)
    && hasText(entry.revision) && Array.isArray(entry.aliases) && entry.aliases.every(hasText)
    && Array.isArray(entry.sources) && entry.sources.length > 0 && entry.sources.every(validSource);
  if (data.contract !== '1.3' || data.siteId !== siteId || data.locale !== locale
      || !Array.isArray(data.entries) || !data.entries.length || !data.entries.every(validEntry)
      || new Set(data.entries.map(entry => entry.id)).size !== data.entries.length) {
    throw new Error('Invalid site guide.');
  }
  return data;
}

// Plain, case-insensitive phrase search within published questions and aliases.
export function searchGuide(catalogue, question) {
  const query = normalized(question);
  if (!query) return [];
  const terms = query.split(' ');
  return catalogue.entries.filter(entry =>
    [entry.question, ...entry.aliases].some(label => {
      const phrase = normalized(label);
      // A literal phrase is useful even when the visitor types only part of a title.
      // Keep every query word: a qualified request (e.g. price or booking) must match in full.
      return phrase === query || (query.length >= 3 && terms.some(word => word.length > 2
        && !['what', 'where', 'which', 'does', 'the', 'can', 'for', 'how', 'who', 'are', 'you', 'your', 'before', 'with', 'see'].includes(word))
        && (' ' + phrase + ' ').includes(' ' + query + ' '));
    }));
}

export function prepareRequest(catalogue, question) {
  const matches = searchGuide(catalogue, question);
  const passages = matches.length === 1 ? matches[0].sources.map(source => ({
    entryId: matches[0].id, sourceId: source.id, text: source.passage,
  })) : [];
  return { version: 1, siteId: catalogue.siteId, locale: catalogue.locale, question, passages };
}

// Only the confirmed payload can be used. Recheck it against the current local snapshot.
export function answerDemo(route, request, catalogue) {
  if (route.state !== 'available' || route.provider !== demoProvider) throw new Error('Demo is unavailable.');
  const approved = prepareRequest(catalogue, request.question);
  const matches = searchGuide(catalogue, request.question);
  const valid = matches.length === 1 && JSON.stringify(request) === JSON.stringify(approved);
  return {
    version: 1, status: valid ? 'answered' : 'unsupported',
    entryId: valid ? matches[0].id : null, sourceIds: valid ? approved.passages.map(p => p.sourceId) : [],
    providerId: demoProvider.id, model: demoProvider.model, isDemo: true,
  };
}
