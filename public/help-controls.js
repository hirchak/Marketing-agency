// The host reads only its own public JSON and the visitor's Help controls.
import { answerDemo, prepareRequest, readCatalogue, resolveRoute, searchGuide } from './help-port.js';

const demoLabel = 'Demo provider · Faura catalogue v1';
const unknown = "I don't know. This site's guide doesn't cover that yet.";
const styles = `
  :host {display:block; font:inherit; color:inherit}
  * {box-sizing:border-box}
  [hidden] {display:none !important}
  .layout {display:grid; grid-template-columns:minmax(0, 2fr) minmax(13rem, 1fr);
    gap:clamp(1.5rem,5vw,5rem); align-items:start}
  input,select,button {font:inherit; color:inherit}
  button {border:0; background:transparent}
  input,select {width:100%; min-width:0}
  option {color:CanvasText; background:Canvas}
  button,summary {cursor:pointer}
  summary:hover {text-decoration:underline}
  :focus-visible {outline:3px solid var(--text-primary); outline-offset:3px}
  form,fieldset,.preview {margin:0; padding:0; border:0}
  label,summary,legend {font-weight:600}
  .query {display:flex; gap:.6rem; margin-top:.4rem}
  .query button {flex:none}
  .settings {border-top:1px solid var(--border-bright); padding:.65rem 0}
  .settings fieldset {margin:.6rem 0 0}
  .settings label, .meta {font-size:.875rem}
  .settings select {margin-top:.25rem}
  p,blockquote {margin:.5rem 0; line-height:1.55}
  blockquote {border-inline-start:2px solid currentColor; padding-left:.8rem}
  .preview {margin-top:1rem}
  pre {white-space:pre-wrap; overflow-wrap:anywhere; font:.85rem/1.5 monospace; max-height:16rem;
    overflow:auto; padding:.75rem; background:color-mix(in srgb,currentColor 6%,transparent)}
  [aria-live] button {margin:0 .4rem .4rem 0}
  .actions {display:flex; flex-wrap:wrap; gap:.5rem}
  a {color:inherit; text-underline-offset:.2em}
  summary {min-height:44px; padding-block:.65rem}
  .layout > div, fieldset {min-width:0}
  [aria-live]:not(:empty) {margin-top:1rem; max-width:70ch}
  [aria-live] p:not(:first-child), blockquote, .meta {font-size:.875rem; color:var(--text-secondary)}
  blockquote {border-color:var(--border-bright)}
  button:disabled {opacity:.6; cursor:default}
  @media(max-width:650px) {
    .layout {grid-template-columns:minmax(0,1fr); gap:1rem}
    .query, .actions {display:grid}
    button {width:100%; min-height:44px}
    [aria-live] a {display:inline-flex; align-items:center; min-height:44px}
  }
`;

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

class FauraHelp extends HTMLElement {
  disconnectedCallback() { this.releaseLayout?.(); }
  async connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const connection = Symbol();
    this.connection = connection;
    root.innerHTML = `<style>${styles}</style><div class="layout" hidden>
      <div>
        <form><label part="label" for="question">Ask a question</label>
          <div class="query"><input part="field" id="question" type="search" maxlength="300" list="topics" required autocomplete="off">
          <button part="primary" type="submit">Search guide</button></div>
          <datalist id="topics"></datalist>
        </form>
        <div class="preview" hidden>
          <strong>Review your Demo request</strong><p>Destination: This browser tab</p>
          <pre tabindex="0"></pre><div class="actions">
          <button type="button" class="confirm" part="primary">Run Demo</button>
          <button type="button" class="cancel" part="secondary">Cancel</button></div>
        </div>
        <div role="status" aria-live="polite"></div>
      </div>
      <details class="settings"><summary>Help settings</summary><fieldset aria-label="Help settings">
        <label part="label" for="provider">Provider</label><select part="field select" id="provider">
          <option value="off">Off</option><option value="demo">Demo provider</option>
          <option value="managed">Our AI</option><option value="own">Your AI</option>
        </select><p class="meta" role="status"></p></fieldset></details>
    </div>`;
    const get = selector => root.querySelector(selector);
    const status = get('[aria-live]');
    let catalogue;
    try {
      const url = new URL('./faq-content.json', import.meta.url);
      const response = await fetch(url, { credentials: 'omit', mode: 'same-origin', redirect: 'error' });
      if (!response.ok) throw new Error('Missing guide.');
      catalogue = readCatalogue(await response.json(), this.dataset.site, 'en');
    } catch {
      if (!this.isConnected || this.connection !== connection) return;
      root.replaceChildren(element('p', 'The search guide could not load. Use the source links in this section.'));
      return;
    }

    if (!this.isConnected || this.connection !== connection) return;
    for (const entry of catalogue.entries) {
      const option = document.createElement('option');
      option.value = entry.question;
      get('datalist').append(option);
    }
    const input = get('input');
    const selector = get('select');
    const submit = get('button[type="submit"]');
    const preview = get('.preview');
    const settings = get('.settings');
    const wide = matchMedia('(min-width:651px)');
    settings.open = wide.matches;
    const setLayout = event => { settings.open = event.matches; };
    wide.addEventListener('change', setLayout);
    this.releaseLayout = () => wide.removeEventListener('change', setLayout);
    const route = () => resolveRoute(selector.value, location.hostname);
    let request;

    function clearPreview() {
      request = null;
      preview.hidden = true;
      get('pre').textContent = '';
    }
    function clear() {
      clearPreview();
      status.replaceChildren();
    }
    function updateMode() {
      clear();
      const choice = route();
      submit.disabled = choice.state === 'unavailable';
      submit.textContent = selector.value === 'demo' ? 'Preview Demo' : 'Search guide';
      get('.meta').textContent = choice.message || 'Uses this guide in this browser tab.';
    }
    function showAnswer(entry, provenance) {
      status.replaceChildren(element('p', entry.answer));
      for (const source of entry.sources) {
        const link = element('a', source.heading);
        link.href = source.anchor;
        const line = element('p', 'Source: ');
        line.append(link);
        status.append(line);
        if (provenance) status.append(element('blockquote', source.passage));
      }
      if (provenance) status.append(element('p', demoLabel));
    }
    function plainSearch() {
      const matches = searchGuide(catalogue, input.value);
      if (matches.length === 1) return showAnswer(matches[0]);
      status.replaceChildren(element('p', matches.length ? 'Which topic do you mean?' : unknown));
      for (const entry of matches) {
        const button = element('button', entry.question);
        button.type = 'button';
        button.part.add('secondary');
        button.onclick = () => { input.value = entry.question; get('form').requestSubmit(); };
        status.append(button);
      }
    }
    function fallback(message) {
      const button = element('button', 'Search without AI');
      button.type = 'button';
      button.part.add('secondary');
      button.onclick = () => { selector.value = 'off'; updateMode(); plainSearch(); input.focus(); };
      status.replaceChildren(element('p', message), button);
    }
    get('form').onsubmit = event => {
      event.preventDefault();
      clear();
      const choice = route();
      if (choice.state === 'off') return plainSearch();
      if (choice.state !== 'available') return;
      if (searchGuide(catalogue, input.value).length > 1) return plainSearch();
      request = prepareRequest(catalogue, input.value);
      get('pre').textContent = [request.question, ...request.passages.map(passage => passage.text)].join('\n\n');
      preview.hidden = false;
      get('.confirm').focus();
    };
    get('.confirm').onclick = () => {
      if (!request) return;
      try {
        const result = answerDemo(route(), request, catalogue);
        const entry = catalogue.entries.find(item => item.id === result.entryId);
        if (result.status === 'answered' && entry) showAnswer(entry, result);
        else fallback(unknown + ' ' + demoLabel);
      } catch {
        fallback('Demo could not answer this question.');
      }
      clearPreview();
      submit.focus();
    };
    function cancel() { clearPreview(); input.focus(); }
    get('.cancel').onclick = cancel;
    get('.layout').onkeydown = event => {
      if (event.key !== 'Escape') return;
      if (!preview.hidden) cancel();
      else if (settings.open && settings.contains(root.activeElement)) {
        settings.open = false;
        get('summary').focus();
      } else return;
      event.preventDefault();
      event.stopPropagation();
    };
    input.oninput = clear;
    selector.onchange = updateMode;
    updateMode();
    get('.layout').hidden = false;
  }
}

customElements.define('faura-help', FauraHelp);
