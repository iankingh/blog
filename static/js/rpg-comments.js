(() => {
  const panel = document.querySelector('[data-comments]');
  if (!panel) return;
  const status = panel.querySelector('[data-comment-status]');
  const button = panel.querySelector('[data-comment-load]');
  const thread = panel.querySelector('#disqus_thread');
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    status.textContent = '本機預覽不載入留言。';
    const publicLink = panel.querySelector('.guestbook-public-link');
    if (publicLink) publicLink.hidden = false;
    return;
  }

  const { shortname, threadId, pageUrl, pageTitle } = panel.dataset;
  const guestbook = panel.hasAttribute('data-guestbook');
  if (!/^[a-z0-9-]+$/.test(shortname || '') || (guestbook && (!threadId || !/^https:\/\//.test(pageUrl || '')))) {
    status.textContent = '留言區暫時無法使用。';
    return;
  }

  let timeout;
  let script;
  function loadComments() {
    if (button.disabled) return;
    if (script) {
      location.reload();
      return;
    }
    button.disabled = true;
    button.hidden = guestbook;
    status.textContent = '正在載入留言…';
    thread.setAttribute('aria-busy', 'true');
    window.disqus_config = function () {
      if (guestbook) {
        this.page.identifier = threadId;
        this.page.url = pageUrl;
        this.page.title = pageTitle;
      }
      this.callbacks.onReady = [() => {
        clearTimeout(timeout);
        status.textContent = '留言已載入。';
        thread.setAttribute('aria-busy', 'false');
        button.hidden = true;
      }];
    };
    script = document.createElement('script');
    script.async = true;
    script.src = `https://${shortname}.disqus.com/embed.js`;
    script.addEventListener('error', () => {
      clearTimeout(timeout);
      script.remove();
      script = undefined;
      thread.setAttribute('aria-busy', 'false');
      status.textContent = '留言載入失敗。';
      button.textContent = '重試載入留言';
      button.hidden = false;
      button.disabled = false;
    });
    timeout = setTimeout(() => {
      thread.setAttribute('aria-busy', 'false');
      status.textContent = '留言載入時間較長，你可以繼續等待或重新整理。';
      button.textContent = '重新整理頁面';
      button.hidden = false;
      button.disabled = false;
    }, 15000);
    document.head.append(script);
  }
  button.addEventListener('click', loadComments);
  if (guestbook) loadComments();
  else button.hidden = false;
})();
