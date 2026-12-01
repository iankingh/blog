(() => {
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
