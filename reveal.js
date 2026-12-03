/* Görgetésre megjelenő elemek – minden oldalon ugyanaz.
   A "js-anim" osztályt az oldal <head>-ében lévő kis szkript teszi a <html>-re,
   így az elemek már az első kirajzolás előtt rejtettek (nincs villanás). */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js-anim')) return;

  // A főoldal (body.home) az eredeti tempóban fut, az aloldalak kicsit gyorsabban és korábban
  var fast = !document.body.classList.contains('home');
  if (fast) root.classList.add('rv-fast');
  var dur = fast ? 650 : 900;
  var scale = fast ? 0.7 : 1;

  // [szelektor, késleltetés lépése ms-ban]
  var groups = [
    ['.section-heading', 0],
    ['.product-card', 110],          // rácsban soronként balról jobbra
    ['.about-lead', 0],
    ['.story-photo', 0],
    ['.story-copy > *', 90],
    ['.about-cta', 0],
    ['.sz-calc', 0],
    ['.sz-more', 0],
    ['.sz-order', 0],
    ['.sz-important', 0],
    ['.sz-final', 0],
    ['.reviews-head', 0],
    ['.reviews-grid', 0],
    ['.about-copy > *', 90],
    ['.info-grid article > *', 90],
    ['.care-card', 110],
    ['.care-warning-box', 0],
    ['.contact-form-box', 0],
    ['.rv', 0]
  ];

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      var d = parseFloat(el.style.getPropertyValue('--rv-d')) || 0;
      // Az animáció végén az elem visszakapja a saját (pl. hover) stílusát
      setTimeout(function () { el.classList.add('rv-done'); }, d + dur + 100);
    });
  }, fast ? { threshold: 0.04, rootMargin: '0px 0px 0px 0px' } : { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  groups.forEach(function (g) {
    var els = document.querySelectorAll(g[0]);
    var cols = 0;
    if (g[0] === '.product-card' && els.length) {
      var grid = els[0].parentElement;
      cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length || 1;
    }
    els.forEach(function (el, i) {
      var idx = cols ? i % cols : i;
      el.style.setProperty('--rv-d', Math.round(idx * g[1] * scale) + 'ms');
      io.observe(el);
    });
  });

  window.__rvOk = true;
})();