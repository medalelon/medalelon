// Görgetésre megjelenő elemek. Működéséhez a <head>-ben lévő kis szkript
// előre felteszi a "js-anim" osztályt a <html>-re (így nincs villanás).
(function () {
  const root = document.documentElement;
  if (!root.classList.contains('js-anim')) return;

  // A főoldal lassabb, az aloldalak kicsit gyorsabbak
  const fast = !document.body.classList.contains('home');
  if (fast) root.classList.add('rv-fast');
  const dur = fast ? 650 : 900;
  const scale = fast ? 0.7 : 1;

  // [szelektor, késleltetés lépése ms-ban]
  const groups = [
    ['.section-heading', 0],
    ['.product-card', 110],
    ['.about-lead', 0],
    ['.story-photo', 0],
    ['.story-copy > *', 90],
    ['.about-cta', 0],
    ['.sz-calc', 0],
    ['.sz-more', 0],
    ['.sz-order', 0],
    ['.sz-important', 0],
    ['.reviews-head', 0],
    ['.reviews-grid', 0],
    ['.about-copy > *', 90],
    ['.info-grid article > *', 90],
    ['.care-card', 110],
    ['.care-warning-box', 0],
    ['.contact-form-box', 0],
    ['.rv', 0]
  ];

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      const delay = parseFloat(el.style.getPropertyValue('--rv-d')) || 0;
      // Az animáció végén az elem visszakapja a saját (pl. hover) stílusát
      setTimeout(() => el.classList.add('rv-done'), delay + dur + 100);
    });
  }, fast
    ? { threshold: 0.04 }
    : { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  groups.forEach(([selector, step]) => {
    const els = document.querySelectorAll(selector);
    let cols = 0;
    if (selector === '.product-card' && els.length) {
      cols = getComputedStyle(els[0].parentElement).gridTemplateColumns.split(' ').length || 1;
    }
    els.forEach((el, i) => {
      const idx = cols ? i % cols : i;
      el.style.setProperty('--rv-d', Math.round(idx * step * scale) + 'ms');
      io.observe(el);
    });
  });

  window.__rvOk = true;
})();
