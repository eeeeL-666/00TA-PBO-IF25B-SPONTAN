(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Ikon pada chip hero + ikon pada kartu Why Choose Us + bintang testimoni
  function injectIcons() {
    var c1 = document.getElementById('chip-ico-1');
    var c2 = document.getElementById('chip-ico-2');
    if (c1) c1.innerHTML = LO.icons.shield;
    if (c2) c2.innerHTML = LO.icons.tag;
    LO.qsa('[data-icon]').forEach(function (el) {
      var name = el.getAttribute('data-icon');
      if (LO.icons[name]) el.innerHTML = LO.icons[name];
    });
    // [A18]
    LO.qsa('[data-stars]').forEach(function (el) {
      var n = parseInt(el.getAttribute('data-stars'), 10) || 5;
      var html = '';
      for (var i = 1; i <= 5; i++) {
        html += '<span style="opacity:' + (i <= n ? 1 : .25) + '">' + LO.icons.star + '</span>';
      }
      el.innerHTML = html;
      el.setAttribute('aria-label', 'Rating ' + n + ' dari 5');
    });
  }

    // Slider testimoni: tombol, titik, swipe, autoplay
  function initTestimonials() {
    var root = document.getElementById('hm-tm');
    var track = document.getElementById('hm-tm-track');
    if (!root || !track) return;
    var slides = track.children;
    var dotsBox = document.getElementById('hm-tm-dots');
    var index = 0;
    var timer = null;

    for (var i = 0; i < slides.length; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hm-tm-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Testimoni ' + (i + 1));
      dot.setAttribute('data-i', i);
      dotsBox.appendChild(dot);
    }

    function go(n) {
      index = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * index) + '%)';
      LO.qsa('.hm-tm-dot', dotsBox).forEach(function (d, k) {
        d.classList.toggle('is-active', k === index);
        d.setAttribute('aria-selected', k === index ? 'true' : 'false');
      });
    }
    function start() { stop(); timer = setInterval(function () { go(index + 1); }, 6000); }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    document.getElementById('hm-tm-prev').addEventListener('click', function () { go(index - 1); start(); });
    document.getElementById('hm-tm-next').addEventListener('click', function () { go(index + 1); start(); });
    dotsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.hm-tm-dot');
      if (b) { go(parseInt(b.getAttribute('data-i'), 10)); start(); }
    });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    var x0 = null;
    root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      x0 = null; start();
    });

    go(0);
    start();
  }

    // Scroll reveal (IntersectionObserver, aman jika tidak didukung)
  var io = null;
  LO.observeReveal = function (scope) {
    var nodes = LO.qsa('.reveal', scope || document);
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    nodes.forEach(function (n) { if (!n.classList.contains('is-visible')) io.observe(n); });
  };

    // Hitung naik angka statistik hero
  function initCounters() {
    LO.qsa('[data-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = val.toLocaleString('id-ID');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function init() {
    injectIcons();
    initTestimonials();
    initCounters();
    LO.observeReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

