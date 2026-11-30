(() => {
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
  const shortname = document.currentScript?.dataset.shortname;
  if (!/^[a-z0-9-]+$/.test(shortname || '')) return;

  let loaded = false;
  const loadDisqus = () => {
    if (loaded) return;
    loaded = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://${shortname}.disqus.com/embed.js`;
    document.head.append(script);
  };

  const target = document.querySelector('.article-comments') || document.querySelector('#disqus_thread');
  if (!target || typeof IntersectionObserver !== 'function') {
    loadDisqus();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      loadDisqus();
    }
  }, { rootMargin: '400px' });
  observer.observe(target);
})();
