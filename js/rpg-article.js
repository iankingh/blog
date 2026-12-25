(() => {
  const toc = document.querySelector('.article-toc');
  if (toc && toc.querySelectorAll('a').length >= 8) {
    if (window.matchMedia?.('(max-width: 820px)').matches) toc.open = false;
    const summary = toc.querySelector('summary');
    const body = document.querySelector('.article-body');
    if (!body) return;
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'back-to-toc';
    back.textContent = '↑ 回目錄';
    back.addEventListener('click', () => {
      if (back.classList.contains('floating')) back.hidden = true;
      toc.open = true;
      summary.focus({ preventScroll: true });
      toc.scrollIntoView({ block: 'start' });
    });
    body.after(back);
    // Keep a normal end-of-article button when visibility tracking is unavailable.
    if ('IntersectionObserver' in window) {
      back.hidden = true;
      back.classList.add('floating');
      const observer = new IntersectionObserver(() => {
        back.hidden = toc.getBoundingClientRect().bottom > 0 || body.getBoundingClientRect().bottom <= 0;
      });
      observer.observe(toc);
      observer.observe(body);
    }
  }

  const blocks = document.querySelectorAll('.article-body .highlight');
  if (!blocks.length || !navigator.clipboard) return;

  const liveRegion = document.createElement('span');
  liveRegion.className = 'sr-only';
  liveRegion.setAttribute('role', 'status');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.setAttribute('aria-atomic', 'true');
  document.body.append(liveRegion);

  const timers = new WeakMap();
  let announceTimer;
  const announce = message => {
    if (announceTimer) window.clearTimeout(announceTimer);
    liveRegion.textContent = '';
    announceTimer = window.setTimeout(() => {
      liveRegion.textContent = message;
      announceTimer = undefined;
    }, 20);
  };

  blocks.forEach(block => {
    const code = block.querySelector('pre code');
    if (!code) return;
    const button = document.createElement('button');
    button.className = 'copy-code';
    button.type = 'button';
    button.textContent = '複製程式碼';
    button.setAttribute('aria-label', '複製此段程式碼');
    button.addEventListener('click', async () => {
      const existing = timers.get(button);
      if (existing) window.clearTimeout(existing);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = '已複製';
        announce('已複製程式碼');
      } catch {
        button.textContent = '請選取程式碼複製';
        announce('無法自動複製，請選取程式碼複製');
      }
      const pending = timers.get(button);
      if (pending) window.clearTimeout(pending);
      const timerId = window.setTimeout(() => {
        button.textContent = '複製程式碼';
        timers.delete(button);
      }, 2000);
      timers.set(button, timerId);
    });
    block.append(button);
  });
})();
