// Run with: node .github/scripts/check-search.cjs
// Exercise the shipped search script with deferred fetches and a small DOM harness.
// Browser layout/dialog behavior is checked separately in the local preview.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repoRoot = path.resolve(__dirname, '../..');
const source = fs.readFileSync(path.join(repoRoot, 'static/js/rpg-home.js'), 'utf8');

class TextNode {
  constructor(text) {
    this.nodeType = 3;
    this.textContent = String(text);
  }
  contains() { return false; }
}

class Element {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.listeners = {};
    this.attributes = {};
    this.hidden = false;
    this.isConnected = true;
    this.dataset = {};
    this.value = '';
    this._textContent = '';
    this.clicked = 0;
    const values = new Set();
    this.classList = { remove: name => values.delete(name), toggle: (name, enabled) => enabled ? values.add(name) : values.delete(name), contains: name => values.has(name) };
  }
  get textContent() {
    return this.children.length ? this.children.map(child => child.textContent).join('') : this._textContent;
  }
  set textContent(value) {
    this.children = [];
    this._textContent = String(value);
  }
  addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
  dispatch(type, props = {}) {
    const event = { target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...props };
    for (const callback of this.listeners[type] || []) callback(event);
    return event;
  }
  click() {
    this.clicked += 1;
    return this.dispatch('click');
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name]; }
  removeAttribute(name) { delete this.attributes[name]; }
  scrollIntoView() {}
  append(...children) { children.forEach(child => { child.parent = this; this.children.push(child); }); }
  replaceChildren(...children) { this.children = []; this.append(...children); }
  contains(other) { return other === this || this.children.some(child => child.contains(other)); }
  closest() { return ['INPUT', 'TEXTAREA', 'SELECT'].includes(this.tagName) ? this : null; }
  getBoundingClientRect() { return { left: 0, right: 100, top: 0, bottom: 100 }; }
  set innerHTML(_) { throw new Error('HTML injection is not allowed'); }
}

function harness(extraContext = {}) {
  const document = new Element();
  const dialog = new Element('dialog');
  dialog.open = false;
  dialog.dataset.indexUrl = '/blog/search-index.json';
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => {
    dialog.open = false;
    setImmediate(() => dialog.dispatch('close'));
  };
  const input = new Element('input');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', 'search-results');
  input.setAttribute('aria-expanded', 'false');
  const results = new Element();
  results.id = 'search-results';
  results.setAttribute('role', 'listbox');
  results.setAttribute('aria-busy', 'false');
  const status = new Element('p');
  const more = new Element('button');
  more.hidden = true;
  const retry = new Element('button');
  retry.hidden = true;
  const close = new Element('button');
  const opener = new Element('button');
  const menu = new Element('button');
  menu.setAttribute('aria-expanded', 'false');
  const sidebar = new Element('aside');
  const sideLink = new Element('a');
  sidebar.append(sideLink);
  sidebar.querySelector = () => sideLink;
  dialog.append(input, close, retry, results, more);
  sidebar.querySelectorAll = () => [sideLink];
  const bySelector = { '#search-dialog': dialog, '#quest-search': input, '.search-results': results, '.search-status': status, '.search-retry': retry, '.search-more': more, '.search-close': close, '.menu-toggle': menu, '#sidebar': sidebar };
  document.querySelector = selector => bySelector[selector];
  document.querySelectorAll = selector => selector === '[data-search-open]' ? [opener] : [];
  document.createElement = tag => {
    const element = new Element(tag);
    element.focus = () => { document.activeElement = element; };
    return element;
  };
  document.createTextNode = text => new TextNode(text);
  for (const element of Object.values(bySelector).concat(opener, sideLink)) element.focus = () => { document.activeElement = element; };
  document.activeElement = opener;
  const requests = [];
  const fetch = url => {
    assert.equal(url, '/blog/search-index.json');
    return new Promise((resolve, reject) => requests.push({ resolve, reject }));
  };
  vm.runInNewContext(source, { document, fetch, Promise, Error, RegExp, Set, ...extraContext });
  return { document, dialog, input, results, status, retry, more, close, opener, menu, sidebar, sideLink, requests };
}
const tick = () => new Promise(resolve => setImmediate(resolve));
const fixture = [
  { title: '<img src=x onerror=alert(1)> Hikari', url: '/blog/hikari/', tags: ['Java'], summary: 'Short excerpt', content: 'Intro text before connectionTimeout FULLTEXT_ONLY and trailing details.', date: '2024.07.02', lastmod: '2026.03.26' },
  { title: 'Other', url: '/blog/other/', tags: [], summary: 'Other summary', content: 'Other body', date: '2026.10.04' }
];
const respond = (h, data = fixture) => h.requests.at(-1).resolve({ ok: true, json: async () => data });
const type = (h, value, props = {}) => { h.input.value = value; h.input.dispatch('input', props); };
const marksOf = el => el.children.filter(child => child.tagName === 'MARK').map(child => child.textContent);

(async () => {
  const h = harness();
  assert.equal(h.requests.length, 0, 'Loading page must not fetch the index');
  h.opener.dispatch('click');
  assert(h.dialog.open);
  assert.equal(h.document.activeElement, h.input);
  assert.equal(h.requests.length, 1);
  assert(h.status.textContent.includes('載入'));
  type(h, 'notfound');
  type(h, 'connectionTimeout');
  assert.equal(h.requests.length, 1, 'Rapid input must share the pending request');
  respond(h);
  await tick();
  assert.equal(h.results.children.length, 1);
  assert.equal(h.results.children[0].children[0].textContent, fixture[0].title);
  assert(h.results.children[0].children[1].textContent.includes('connectionTimeout'), 'Body-only match must render matched snippet');
  assert.deepEqual(marksOf(h.results.children[0].children[1]), ['connectionTimeout'], 'Matched snippet must wrap query word in <mark>');
  assert.equal(h.results.children[0].children[2].textContent, '更新 2026.03.26 · Java');
  assert.equal(h.results.getAttribute('aria-busy'), 'false');
  type(h, 'JAvA FULLTEXT_ONLY');
  await tick();
  assert.equal(h.results.children.length, 1, 'All words must match case-insensitively across title/tags/full text');
  assert.deepEqual(marksOf(h.results.children[0].children[1]), ['FULLTEXT_ONLY']);
  type(h, 'Hikari');
  await tick();
  assert.equal(h.results.children[0].children[0].textContent, fixture[0].title);
  assert.deepEqual(marksOf(h.results.children[0].children[0]), ['Hikari'], 'Title match must highlight matched term safely without innerHTML');
  assert.equal(h.results.children[0].children[1].textContent, 'Short excerpt', 'Title-only match must fall back to summary');
  type(h, 'Other');
  await tick();
  assert.equal(h.results.children[0].children[2].textContent, '更新 2026.10.04', 'An older index without lastmod must fall back to its publication date');
  type(h, 'no-result');
  await tick();
  assert.equal(h.results.children.length, 0);
  assert(h.status.textContent.includes('尚未找到'));
  h.document.dispatch('keydown', { key: 'Escape', target: h.input });
  assert(!h.dialog.open);
  assert.equal(h.document.activeElement, h.opener);
  await tick();
  h.opener.dispatch('click');
  await tick();
  assert.equal(h.requests.length, 1, 'A loaded index must be cached across reopening');
  type(h, '   ');
  await tick();
  assert.equal(h.results.children.length, 0);
  assert(h.status.textContent.includes('輸入關鍵字'));

  // Weighted relevance ranking: title > tags > summary > body, tie-break by lastmod desc
  const ranking = harness();
  const rankFixture = [
    { title: 'Body only older', url: '/blog/body-old/', tags: [], summary: 'Plain', content: 'Contains spring in body', date: '2024.01.01', lastmod: '2025.01.01' },
    { title: 'Body only newer', url: '/blog/body-new/', tags: [], summary: 'Plain', content: 'Contains spring in body', date: '2024.01.01', lastmod: '2026.05.01' },
    { title: 'Summary match', url: '/blog/summary/', tags: [], summary: 'Notes about spring config', content: 'Details', date: '2024.01.01', lastmod: '2025.02.01' },
    { title: 'Tag match', url: '/blog/tag/', tags: ['Spring'], summary: 'Plain', content: 'Details', date: '2024.01.01', lastmod: '2024.06.01' },
    { title: 'Spring Boot Guide', url: '/blog/title/', tags: [], summary: 'Plain', content: 'Details', date: '2024.01.01', lastmod: '2023.01.01' }
  ];
  ranking.opener.dispatch('click');
  type(ranking, 'spring');
  respond(ranking, rankFixture);
  await tick();
  assert.deepEqual(
    ranking.results.children.map(item => item.href),
    ['/blog/title/', '/blog/tag/', '/blog/summary/', '/blog/body-new/', '/blog/body-old/'],
    'Results must rank title > tags > summary > body with lastmod desc tie-break'
  );

  // Reveal cached matches in batches while keeping the keyboard selection in sync.
  const capped = harness();
  const manyPosts = Array.from({ length: 42 }, (_, i) => ({
    title: `Spring Note ${i + 1}`,
    url: `/blog/note-${i + 1}/`,
    tags: ['Java'],
    summary: `Summary ${i + 1}`,
    content: `Body ${i + 1}`,
    date: '2026.01.01',
    lastmod: `2026.01.${String(i + 1).padStart(2, '0')}`
  }));
  capped.opener.dispatch('click');
  type(capped, 'Spring');
  respond(capped, manyPosts);
  await tick();
  assert.equal(capped.results.children.length, 30, 'Rendered results must be capped at 30');
  assert.equal(capped.status.textContent, '找到 42 筆，顯示前 30 筆');

  assert(!capped.more.hidden);
  const first = capped.results.children[0];
  capped.more.click();
  assert.equal(capped.results.children.length, 42);
  assert.equal(capped.results.children[0], first);
  assert.equal(new Set(capped.results.children.map(item => item.href)).size, 42);
  assert.equal(capped.input.getAttribute('aria-activedescendant'), 'search-result-30');
  assert.equal(capped.document.activeElement, capped.input);
  assert(capped.more.hidden);
  assert.equal(capped.status.textContent, '找到 42 筆');
  type(capped, 'Spring');
  assert.equal(capped.results.children.length, 30);
  type(capped, 'Nonexistent');
  capped.more.click();
  assert(capped.more.hidden);
  assert.equal(capped.results.children.length, 0);
  assert.equal(capped.requests.length, 1);

  for (const total of [30, 60, 61]) {
    const batch = harness();
    batch.opener.click();
    type(batch, 'Spring');
    respond(batch, Array.from({ length: total }, (_, i) => ({
      ...manyPosts[0], url: `/blog/${i}/`
    })));
    await tick();
    for (let start = 30; start < total; start += 30) {
      assert(!batch.more.hidden);
      batch.more.click();
      assert.equal(batch.input.getAttribute('aria-activedescendant'), `search-result-${start}`);
      assert.equal(batch.results.children.length, Math.min(total, start + 30));
    }
    assert(batch.more.hidden);
    assert.equal(batch.results.children.length, total);
  }

  // Keyboard navigation: Cmd/Ctrl + K, ArrowDown, ArrowUp, Enter, Escape, and ARIA combobox/listbox states
  const keys = harness();
  assert.equal(keys.input.getAttribute('role'), 'combobox');
  assert.equal(keys.results.getAttribute('role'), 'listbox');
  assert.equal(keys.input.getAttribute('aria-expanded'), 'false');
  keys.document.dispatch('keydown', { key: 'k', metaKey: true, target: keys.opener });
  assert(keys.dialog.open, 'Cmd+K must open search dialog');
  type(keys, 'spring');
  respond(keys, rankFixture);
  await tick();
  assert.equal(keys.input.getAttribute('aria-expanded'), 'true', 'Rendered results must set aria-expanded="true"');
  assert(keys.results.children.every(item => item.getAttribute('role') === 'option'), 'Every rendered result must carry role="option"');
  assert(keys.results.children.every(item => item.getAttribute('aria-selected') === 'false'));
  keys.document.dispatch('keydown', { key: 'ArrowDown', target: keys.input });
  assert(keys.results.children[0].classList.contains('is-active'));
  assert.equal(keys.results.children[0].getAttribute('aria-selected'), 'true');
  assert.equal(keys.input.getAttribute('aria-activedescendant'), 'search-result-0');
  keys.close.focus();
  keys.document.dispatch('keydown', { key: 'k', metaKey: true, target: keys.close });
  assert.equal(keys.document.activeElement, keys.input, 'Cmd+K while dialog is open must focus input');
  assert.equal(keys.results.children.length, rankFixture.length, 'Cmd+K while open must not re-run search or clear results');
  assert.equal(keys.input.getAttribute('aria-activedescendant'), 'search-result-0', 'Cmd+K while open must preserve active selection');
  keys.document.dispatch('keydown', { key: 'ArrowDown', target: keys.input });
  assert(!keys.results.children[0].classList.contains('is-active'));
  assert(keys.results.children[1].classList.contains('is-active'));
  keys.document.dispatch('keydown', { key: 'ArrowUp', target: keys.input });
  assert(keys.results.children[0].classList.contains('is-active'));
  for (const target of [keys.close, keys.results.children[1]]) {
    target.focus();
    for (const key of ['ArrowDown', 'ArrowUp', 'Enter']) {
      const event = keys.document.dispatch('keydown', { key, target });
      assert(!event.defaultPrevented, `${key} must retain its native behavior on ${target.tagName}`);
    }
    assert.equal(keys.results.children[0].clicked, 0);
  }
  keys.input.focus();
  for (const ime of [{ isComposing: true }, { isComposing: false, keyCode: 229 }]) {
    for (const key of ['ArrowDown', 'ArrowUp', 'Enter', 'Escape']) {
      const event = keys.document.dispatch('keydown', { key, target: keys.input, ...ime });
      assert(!event.defaultPrevented, `IME must handle ${key} during composition`);
    }
    assert(keys.dialog.open);
    assert.equal(keys.results.children[0].clicked, 0);
  }
  keys.document.dispatch('keydown', { key: 'Enter', target: keys.input });
  assert.equal(keys.results.children[0].clicked, 1, 'Enter must activate the highlighted result');
  type(keys, 'no-such-query-xyz');
  await tick();
  assert.equal(keys.input.getAttribute('aria-expanded'), 'false', 'Empty result set must set aria-expanded="false"');
  assert.equal(keys.input.getAttribute('aria-activedescendant'), undefined);
  type(keys, 'spring');
  await tick();
  assert.equal(keys.input.getAttribute('aria-expanded'), 'true');
  keys.document.dispatch('keydown', { key: 'Escape', target: keys.input });
  assert(!keys.dialog.open);
  assert.equal(keys.input.getAttribute('aria-expanded'), 'false', 'Closing dialog must set aria-expanded="false"');
  assert.equal(keys.input.getAttribute('aria-activedescendant'), undefined);
  keys.document.dispatch('keydown', { key: 'K', ctrlKey: true, target: keys.opener });
  assert(keys.dialog.open, 'Ctrl+K must open search dialog');

  // Cached index must not flicker aria-busy or loading text on subsequent queries
  const cached = harness();
  const busyChanges = [];
  const origSetAttr = cached.results.setAttribute.bind(cached.results);
  cached.results.setAttribute = (name, value) => {
    if (name === 'aria-busy') busyChanges.push(String(value));
    origSetAttr(name, value);
  };
  cached.opener.dispatch('click');
  respond(cached);
  await tick();
  busyChanges.length = 0;
  type(cached, 'Other');
  assert(!busyChanges.includes('true'), 'Cached search must not toggle aria-busy="true"');
  assert(!cached.status.textContent.includes('載入'), 'Cached search must not flash loading status');
  assert.equal(cached.results.children.length, 1);

  // Debounce coalesces rapid trusted user input while clearing immediately and preventing stale navigation/render
  let timerSeq = 0;
  const scheduled = new Map();
  const debounced = harness({
    setTimeout: (fn, ms) => {
      const id = ++timerSeq;
      scheduled.set(id, { fn, ms });
      return id;
    },
    clearTimeout: id => { scheduled.delete(id); }
  });
  debounced.opener.dispatch('click');
  // Start trusted input while loadIndex() is still in flight; resolving loadIndex before debounce fires must not render stale data
  type(debounced, 'O', { isTrusted: true });
  respond(debounced);
  await tick();
  assert.equal(debounced.results.children.length, 0, 'In-flight loadIndex resolving during debounce must not render stale results');
  assert.equal(debounced.results.getAttribute('aria-busy'), 'false');
  type(debounced, 'Ot', { isTrusted: true });
  type(debounced, 'Other', { isTrusted: true });
  assert.equal(scheduled.size, 1, 'Rapid trusted inputs must coalesce into a single debounced timer');
  assert.equal([...scheduled.values()][0].ms, 120);
  assert.equal(debounced.results.children.length, 0, 'Debounced search must wait before rendering');
  const [onlyTimer] = [...scheduled.values()];
  scheduled.clear();
  onlyTimer.fn();
  await tick();
  assert.equal(debounced.results.children.length, 1);
  assert.equal(debounced.input.getAttribute('aria-expanded'), 'true');
  const staleResult = debounced.results.children[0];
  debounced.document.dispatch('keydown', { key: 'ArrowDown', target: debounced.input });
  type(debounced, 'Other筆', { isTrusted: true });
  assert.equal(debounced.results.children.length, 0, 'Starting debounce must clear stale rendered results');
  assert.equal(debounced.input.getAttribute('aria-expanded'), 'false');
  assert.equal(debounced.input.getAttribute('aria-activedescendant'), undefined);
  assert.equal(debounced.status.textContent, '');
  const arrowDuringDebounce = debounced.document.dispatch('keydown', { key: 'ArrowDown', target: debounced.input });
  assert(!arrowDuringDebounce.defaultPrevented, 'ArrowDown during debounce must not select stale results');
  const confirm = debounced.document.dispatch('keydown', { key: 'Enter', target: debounced.input });
  assert(!confirm.defaultPrevented, 'ArrowDown + Enter during debounce must not navigate to stale result');
  assert.equal(staleResult.clicked, 0);
  type(debounced, '   ', { isTrusted: true });
  await tick();
  assert.equal(scheduled.size, 0, 'Clearing input must not be delayed by debounce');
  assert.equal(debounced.results.children.length, 0);
  assert.equal(debounced.input.getAttribute('aria-expanded'), 'false');
  assert(debounced.status.textContent.includes('輸入關鍵字'));

  const race = harness();
  race.opener.dispatch('click');
  type(race, 'Other');
  race.close.dispatch('click');
  race.opener.dispatch('click');
  type(race, 'FULLTEXT_ONLY');
  respond(race);
  await tick();
  assert(race.dialog.open);
  assert.equal(race.results.children.length, 1);
  assert.equal(race.results.children[0].href, '/blog/hikari/');
  assert.equal(race.requests.length, 1, 'Close/reopen must share the pending request and show only the latest input');

  const closed = harness();
  closed.opener.dispatch('click');
  type(closed, 'Other');
  closed.close.dispatch('click');
  respond(closed);
  await tick();
  assert.equal(closed.results.children.length, 0, 'A response must not repopulate a closed dialog');
  closed.opener.dispatch('click');
  await tick();
  assert.equal(closed.results.children.length, 1);
  assert.equal(closed.requests.length, 1);

  const failure = harness();
  failure.opener.dispatch('click');
  type(failure, 'connectionTimeout');
  failure.requests[0].resolve({ ok: false });
  await tick();
  assert(!failure.retry.hidden);
  assert(failure.status.textContent.includes('無法載入'));
  assert.equal(failure.results.getAttribute('aria-busy'), 'false');
  failure.retry.dispatch('click');
  assert.equal(failure.requests.length, 2);
  assert(failure.retry.hidden);
  assert.equal(failure.document.activeElement, failure.input, 'Retry must move focus to the input before hiding its button');
  respond(failure);
  await tick();
  assert.equal(failure.results.children.length, 1);

  const invalid = harness();
  invalid.opener.dispatch('click');
  respond(invalid, [{ ...fixture[0], url: 'javascript:alert(1)' }]);
  await tick();
  assert(!invalid.retry.hidden);
  invalid.retry.dispatch('click');
  invalid.requests[1].reject(new Error('Network unavailable'));
  await tick();
  assert(!invalid.retry.hidden);
  invalid.retry.dispatch('click');
  respond(invalid);
  await tick();
  assert(invalid.retry.hidden);

  const malformed = harness();
  malformed.opener.dispatch('click');
  malformed.requests[0].resolve({ ok: true, json: async () => { throw new SyntaxError('Broken JSON'); } });
  await tick();
  assert(!malformed.retry.hidden);
  malformed.retry.dispatch('click');
  respond(malformed, { unexpected: 'object instead of posts array' });
  await tick();
  assert(!malformed.retry.hidden);
  malformed.retry.dispatch('click');
  respond(malformed, []);
  await tick();
  type(malformed, 'Java');
  await tick();
  assert.equal(malformed.results.children.length, 0);
  assert(malformed.status.textContent.includes('尚未找到'));

  const mobile = harness();
  mobile.menu.dispatch('click');
  assert.equal(mobile.document.activeElement, mobile.sideLink);
  mobile.document.dispatch('keydown', { key: 'Escape', target: mobile.sideLink });
  assert.equal(mobile.document.activeElement, mobile.menu);
  assert.equal(mobile.menu.getAttribute('aria-expanded'), 'false');
  assert(!mobile.sidebar.classList.contains('is-open'));
  mobile.menu.dispatch('click');
  mobile.sideLink.focus();
  mobile.document.dispatch('keydown', { key: '/', target: mobile.sideLink });
  mobile.document.dispatch('click', { target: mobile.input });
  mobile.document.dispatch('keydown', { key: 'Escape', target: mobile.input });
  assert.equal(mobile.document.activeElement, mobile.sideLink);
  assert(mobile.sidebar.classList.contains('is-open'), 'Closing search must not also close the menu underneath');
  mobile.document.dispatch('focusin', { target: mobile.opener });
  assert(!mobile.sidebar.classList.contains('is-open'), 'Tabbing outside dismisses the mobile menu');
  respond(mobile);
  await tick();
  console.log('PASS: lazy load/cache, relevance ranking, snippet/highlight rendering, batched results, keyboard nav, debounce, full text, rapid input and close/reopen races, HTTP/network/malformed retry, safe text rendering, and search/mobile focus.');
})().catch(error => { console.error(error); process.exitCode = 1; });
