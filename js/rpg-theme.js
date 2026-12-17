(() => {
  const key = 'rpg-color-theme';
  const root = document.documentElement;
  const mediaQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;
  const preferredTheme = () => (mediaQuery?.matches ? 'dark' : 'light');
  const resolveTheme = value => (value === 'dark' || value === 'light' ? value : preferredTheme());
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Reading remains available when storage is disabled. */ }

  const updateThemeColor = selected => {
    const color = selected === 'dark' ? '#141916' : '#fafaf7';
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (metas.length) {
      metas.forEach(meta => {
        meta.setAttribute('content', color);
        meta.removeAttribute('media');
      });
    } else if (document.head) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = color;
      document.head.append(meta);
    }
  };

  const apply = (value, persist = false) => {
    const selected = resolveTheme(value);
    root.dataset.theme = selected;
    updateThemeColor(selected);
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const label = selected === 'dark' ? '切換至白晝探索' : '切換至夜間紮營';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(selected === 'dark'));
      const labelEl = button.querySelector('[data-theme-label]');
      if (labelEl) labelEl.textContent = selected === 'dark' ? '白晝探索' : '夜間紮營';
    });
    if (persist) {
      try { localStorage.setItem(key, selected); } catch { /* The switch also works without persistence. */ }
    }
  };

  // Apply before the stylesheet renders to avoid flashing the wrong theme.
  apply(saved);
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    }));
  });
  window.addEventListener('storage', event => {
    if (event.key === key) apply(event.newValue);
  });
  if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', event => {
      let currentSaved;
      try { currentSaved = localStorage.getItem(key); } catch { /* Ignore storage errors. */ }
      if (currentSaved !== 'dark' && currentSaved !== 'light') {
        apply(event.matches ? 'dark' : 'light');
      }
    });
  }
})();
