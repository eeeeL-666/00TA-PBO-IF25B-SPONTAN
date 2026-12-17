(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Ikon nilai-nilai
  function init() {
    LO.qsa('[data-icon]').forEach(function (el) {
      var name = el.getAttribute('data-icon');
      if (LO.icons[name]) el.innerHTML = LO.icons[name];
    });
    reveal();
  }

    // Animasi muncul saat di-scroll (aman bila IntersectionObserver tidak ada)
  function reveal() {
    var nodes = LO.qsa('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
