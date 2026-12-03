// Run the shipped script with controlled network and timer events.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '../../static/js/rpg-comments.js'), 'utf8');

function harness({ guestbook = false, hostname = 'example.org', shortname = 'blog' } = {}) {
  const button = new EventTarget();
  button.hidden = true;
  const status = {};
  const thread = { setAttribute(name, value) { this[name] = value; } };
  const publicLink = { hidden: true };
  const panel = {
    dataset: { shortname, threadId: 'ian-blog-guestbook', pageUrl: 'https://example.org/blog/guestbook/', pageTitle: '留言板' },
    hasAttribute: name => name === 'data-guestbook' && guestbook,
    querySelector: selector => ({
      '[data-comment-status]': status, '[data-comment-load]': button,
      '#disqus_thread': thread, '.guestbook-public-link': guestbook && publicLink,
    })[selector],
  };
  const requests = [];
  const window = {};
  let pending;
  let reloads = 0;
  vm.runInNewContext(source, {
    document: {
      querySelector: () => panel,
      createElement: () => Object.assign(new EventTarget(), { remove() {} }),
      head: { append: script => requests.push(script) },
    },
    window, location: { hostname, reload: () => reloads++ },
    setTimeout(fn) { pending = fn; return 1; },
    clearTimeout() { pending = null; },
  });
  return { button, status, thread, publicLink, requests, window, click: () => button.dispatchEvent(new Event('click')),
    expire: () => pending(), reloads: () => reloads };
}

for (const guestbook of [false, true]) {
  test(guestbook ? 'guestbook keeps the stable identifier' : 'article retains Disqus URL mapping', () => {
    const h = harness({ guestbook });
    assert.equal(h.requests.length, guestbook ? 1 : 0);
    assert.equal(h.button.hidden, guestbook);
    h.click();
    h.click();
    assert.equal(h.requests.length, 1);
    assert.equal(h.requests[0].src, 'https://blog.disqus.com/embed.js');
    assert.equal(h.thread['aria-busy'], 'true');
    const config = { page: {}, callbacks: {} };
    h.window.disqus_config.call(config);
    assert.deepEqual(config.page, guestbook
      ? { identifier: 'ian-blog-guestbook', url: 'https://example.org/blog/guestbook/', title: '留言板' }
      : {});
    config.callbacks.onReady[0]();
    assert.equal(h.thread['aria-busy'], 'false');
    assert(h.button.hidden);
  });
}

for (const guestbook of [false, true]) {
  test(`${guestbook ? 'guestbook' : 'article'} supports retry and slow embed recovery`, () => {
    const h = harness({ guestbook });
    if (!guestbook) h.click();
    h.requests[0].dispatchEvent(new Event('error'));
    assert.equal(h.button.hidden, false);
    assert.equal(h.button.disabled, false);
    h.click();
    assert.equal(h.requests.length, 2);
    h.expire();
    assert.equal(h.button.hidden, false);
    assert.equal(h.button.textContent, '重新整理頁面');
    h.click();
    assert.equal(h.requests.length, 2);
    assert.equal(h.reloads(), 1);
  });
}

test('local preview and invalid configurations make no requests', () => {
  const preview = harness({ guestbook: true, hostname: 'localhost' });
  assert.equal(preview.publicLink.hidden, false);
  for (const h of [preview, harness({ shortname: '' }), harness({ guestbook: true, shortname: '' })]) {
    assert(h.button.hidden);
    h.click();
    assert.equal(h.requests.length, 0);
  }
});
