(() => {
  const BATCH_SIZE = 30;
  const DEBOUNCE_MS = 120;
  const SNIPPET_BEFORE = 40;
  const SNIPPET_AFTER = 100;

  const dialog = document.querySelector('#search-dialog');
  const input = document.querySelector('#quest-search');
  const results = document.querySelector('.search-results');
  const status = document.querySelector('.search-status');
  const more = document.querySelector('.search-more');
  const retry = document.querySelector('.search-retry');
  const menu = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('#sidebar');
  let posts;
  let indexRequest;
  let searchRevision = 0;
  let searchOpener;
  let debounceTimer;
  let activeIndex = -1;

  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const buildMatcher = words => {
    const unique = [...new Set(words.filter(Boolean))].sort((a, b) => b.length - a.length);
    return unique.length ? new RegExp(unique.map(escapeRegExp).join('|'), 'gi') : null;
  };

  const appendHighlighted = (parent, text, matcher) => {
    if (!text) return;
    if (!matcher) {
      parent.append(document.createTextNode(text));
      return;
    }
    matcher.lastIndex = 0;
    let lastIndex = 0;
    let match;
    while ((match = matcher.exec(text)) !== null) {
      if (!match[0]) break;
      if (match.index > lastIndex) {
        parent.append(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      parent.append(mark);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      parent.append(document.createTextNode(text.slice(lastIndex)));
    }
  };

  const extractSnippet = (post, words) => {
    const summaryMatches = post.summary && words.some(word => post.summaryLower.includes(word));
    if (summaryMatches || !post.content) return post.summary;

    let firstIdx = -1;
    for (const word of words) {
      const idx = post.contentLower.indexOf(word);
      if (idx !== -1 && (firstIdx === -1 || idx < firstIdx)) firstIdx = idx;
    }
    if (firstIdx === -1) return post.summary;

    const start = Math.max(0, firstIdx - SNIPPET_BEFORE);
    const end = Math.min(post.content.length, firstIdx + SNIPPET_AFTER);
    const raw = post.content.slice(start, end).replace(/\s+/g, ' ').trim();
    return `${start > 0 ? '…' : ''}${raw}${end < post.content.length ? '…' : ''}`;
  };

  const scorePost = (post, words, queryLower) => {
    let score = 0;
    if (post.titleLower === queryLower) score += 50;
    if (words.length > 1 && post.titleLower.includes(queryLower)) score += 20;
    for (const word of words) {
      if (post.titleLower.includes(word)) {
        score += 100;
        if (post.titleLower.startsWith(word)) score += 30;
      }
      if (post.tagsLower.some(tag => tag === word)) {
        score += 50;
      } else if (post.tagsLower.some(tag => tag.includes(word))) {
        score += 35;
      }
      if (post.summaryLower.includes(word)) score += 15;
      if (post.contentLower.includes(word)) score += 5;
    }
    return score;
  };

  const setActiveIndex = (nextIndex, block = 'nearest') => {
    const items = results.children;
    if (!items.length || nextIndex < 0 || nextIndex >= items.length) {
      activeIndex = -1;
      for (let i = 0; i < items.length; i += 1) {
        items[i].classList.toggle('is-active', false);
        items[i].setAttribute('aria-selected', 'false');
      }
      input.removeAttribute('aria-activedescendant');
      return;
    }
    activeIndex = nextIndex;
    for (let i = 0; i < items.length; i += 1) {
      const isActive = i === activeIndex;
      items[i].classList.toggle('is-active', isActive);
      items[i].setAttribute('aria-selected', String(isActive));
      if (isActive) {
        input.setAttribute('aria-activedescendant', items[i].id);
        if (typeof items[i].scrollIntoView === 'function') {
          items[i].scrollIntoView({ block });
        }
      }
    }
  };

  const clearDebounce = () => {
    if (debounceTimer !== undefined && typeof clearTimeout === 'function') {
      clearTimeout(debounceTimer);
    }
    debounceTimer = undefined;
  };

  const loadIndex = () => {
    if (posts) return Promise.resolve(posts);
    if (!indexRequest) {
      indexRequest = fetch(dialog.dataset.indexUrl).then(response => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      }).then(data => {
        if (!Array.isArray(data) || data.some(post => !post ||
          ['title', 'url', 'summary', 'content', 'date'].some(key => typeof post[key] !== 'string') ||
          (post.lastmod !== undefined && typeof post.lastmod !== 'string') ||
          !post.url.startsWith('/') || post.url.startsWith('//') ||
          !Array.isArray(post.tags) || post.tags.some(tag => typeof tag !== 'string'))) {
          throw new Error('Invalid search index');
        }
        posts = data.map(post => ({
          ...post,
          titleLower: post.title.toLocaleLowerCase(),
          tagsLower: post.tags.map(tag => tag.toLocaleLowerCase()),
          summaryLower: post.summary.toLocaleLowerCase(),
          contentLower: post.content.toLocaleLowerCase(),
          sortDate: post.lastmod || post.date || '',
          searchText: `${post.title} ${post.tags.join(' ')} ${post.summary} ${post.content}`.toLocaleLowerCase()
        }));
        return posts;
      }).finally(() => { indexRequest = undefined; });
    }
    return indexRequest;
  };

  let matches = [];
  let words = [];
  const resetResults = () => {
    matches = [];
    more.hidden = true;
    results.replaceChildren();
    results.scrollTop = 0;
    setActiveIndex(-1);
    input.setAttribute('aria-expanded', 'false');
  };

  const renderMatches = loadedPosts => {
    const queryLower = input.value.trim().toLocaleLowerCase();
    words = queryLower.split(/\s+/).filter(Boolean);
    if (!words.length) {
      input.setAttribute('aria-expanded', 'false');
      status.textContent = '輸入關鍵字，探索所有筆記。';
      return;
    }
    matches = loadedPosts
      .filter(post => words.every(word => post.searchText.includes(word)))
      .map(post => ({ post, score: scorePost(post, words, queryLower) }))
      .sort((a, b) => b.score - a.score || b.post.sortDate.localeCompare(a.post.sortDate));

    if (!matches.length) {
      input.setAttribute('aria-expanded', 'false');
      status.textContent = '尚未找到筆記，試試其他技能或關鍵字。';
      return;
    }
    appendBatch();
    input.setAttribute('aria-expanded', 'true');
  };

  const appendBatch = () => {
    const start = results.children.length;
    const end = Math.min(start + BATCH_SIZE, matches.length);
    more.hidden = end === matches.length;
    status.textContent = more.hidden
      ? `找到 ${matches.length} 筆`
      : `找到 ${matches.length} 筆，顯示前 ${end} 筆`;

    const matcher = buildMatcher(words);
    for (let index = start; index < end; index++) {
      const { post } = matches[index];
      const link = document.createElement('a');
      link.className = 'search-result';
      link.id = `search-result-${index}`;
      link.href = post.url;
      link.setAttribute('role', 'option');
      link.tabIndex = -1;
      link.setAttribute('aria-selected', 'false');
      const title = document.createElement('strong');
      appendHighlighted(title, post.title, matcher);
      const description = document.createElement('span');
      appendHighlighted(description, extractSnippet(post, words), matcher);
      const meta = document.createElement('small');
      const dates = `更新 ${post.lastmod || post.date}`;
      meta.textContent = `${dates}${post.tags.length ? ` · ${post.tags.join(' / ')}` : ''}`;
      link.append(title, description, meta);
      results.append(link);
    }
  };

  more.addEventListener('click', () => {
    if (!dialog.open || more.hidden) return;
    const firstNew = results.children.length;
    input.focus({ preventScroll: true });
    appendBatch();
    setActiveIndex(firstNew, 'start');
  });

  const updateSearch = async () => {
    const revision = ++searchRevision;
    resetResults();
    retry.hidden = true;
    if (posts) {
      results.setAttribute('aria-busy', 'false');
      if (dialog.open) renderMatches(posts);
      return;
    }
    results.setAttribute('aria-busy', 'true');
    status.textContent = '正在載入筆記…';
    try {
      const loadedPosts = await loadIndex();
      if (revision !== searchRevision || !dialog.open) return;
      renderMatches(loadedPosts);
    } catch {
      if (revision !== searchRevision || !dialog.open) return;
      status.textContent = '筆記暫時無法載入，請再試一次。';
      retry.hidden = false;
    } finally {
      if (revision === searchRevision) results.setAttribute('aria-busy', 'false');
    }
  };

  const scheduleSearch = event => {
    clearDebounce();
    if (!input.value.trim() || typeof setTimeout !== 'function' || event?.isTrusted === false) {
      updateSearch();
      return;
    }
    ++searchRevision;
    resetResults();
    results.setAttribute('aria-busy', 'false');
    status.textContent = '';
    debounceTimer = setTimeout(() => {
      debounceTimer = undefined;
      updateSearch();
    }, DEBOUNCE_MS);
  };

  const openSearch = trigger => {
    clearDebounce();
    if (!dialog.open) {
      searchOpener = trigger || document.activeElement;
      dialog.showModal();
    }
    input.focus();
    updateSearch();
  };
  const restoreSearchFocus = () => {
    clearDebounce();
    ++searchRevision;
    resetResults();
    results.setAttribute('aria-busy', 'false');
    if (searchOpener?.isConnected) searchOpener.focus({ preventScroll: true });
    searchOpener = undefined;
  };
  const closeSearch = () => {
    if (!dialog.open) return;
    dialog.close();
    restoreSearchFocus();
  };
  document.querySelectorAll('[data-search-open]').forEach(button => button.addEventListener('click', () => openSearch(button)));
  document.querySelector('.search-close').addEventListener('click', closeSearch);
  dialog.addEventListener('close', () => { if (!dialog.open) restoreSearchFocus(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeSearch(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeSearch();
  });
  document.addEventListener('keydown', event => {
    // Some IMEs report 229 on the confirmation key after compositionend.
    if (event.isComposing || event.keyCode === 229) return;
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        input.focus();
      } else {
        openSearch();
      }
      return;
    }
    if (dialog.open) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSearch();
        return;
      }
      if (event.target !== input) return;
      if (event.key === 'ArrowDown' && results.children.length) {
        event.preventDefault();
        setActiveIndex(activeIndex < results.children.length - 1 ? activeIndex + 1 : 0);
        return;
      }
      if (event.key === 'ArrowUp' && results.children.length) {
        event.preventDefault();
        setActiveIndex(activeIndex > 0 ? activeIndex - 1 : results.children.length - 1);
        return;
      }
      if (event.key === 'Enter' && activeIndex >= 0 && results.children[activeIndex]) {
        event.preventDefault();
        results.children[activeIndex].click();
        return;
      }
      return;
    }
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target?.closest?.('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      openSearch();
    }
  });
  input.addEventListener('input', scheduleSearch);
  retry.addEventListener('click', () => { clearDebounce(); input.focus(); updateSearch(); });

  const closeMenu = (restoreFocus = false) => {
    if (menu.getAttribute('aria-expanded') !== 'true') return;
    if (restoreFocus && sidebar.contains(document.activeElement)) menu.focus({ preventScroll: true });
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', '開啟冒險選單');
    sidebar.classList.remove('is-open');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '關閉冒險選單' : '開啟冒險選單');
    sidebar.classList.toggle('is-open', open);
    if (open) sidebar.querySelector('nav a').focus({ preventScroll: true });
  });
  sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !event.defaultPrevented && !dialog.open) closeMenu(true); });
  const dismissOutsideMenu = event => {
    if (!dialog.open && !dialog.contains(event.target) && !sidebar.contains(event.target) && !menu.contains(event.target)) closeMenu();
  };
  document.addEventListener('focusin', dismissOutsideMenu);
  document.addEventListener('click', dismissOutsideMenu);
})();
