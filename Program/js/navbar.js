/* ==========================================================================
   LongOutdoor — navbar.js
   Pemilik: Angga  |  Commit terkait: A05, A06, A07
   Menyisipkan navbar ke <div id="site-navbar"></div> di semua halaman agar
   konsisten. Halaman aktif dibaca dari <body data-page="...">.
   ========================================================================== */
(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // [A05] Struktur menu
  var LINKS = [
    { page: 'home', label: 'Beranda', href: 'index.html' },
    { page: 'catalog', label: 'Katalog', href: 'pages/catalog.html' },
    { page: 'about', label: 'Tentang Kami', href: 'pages/about.html' },
    { page: 'contact', label: 'Kontak', href: 'pages/contact.html' }
  ];

/* [A35] */
  LINKS.push({ page: 'faq', label: 'FAQ', href: 'pages/faq.html' });
/* [/A35] */
  function activePage() {
    var p = document.body.getAttribute('data-page') || '';
    if (p === 'detail') return 'catalog';
    return p;
  }

  // [A05] Markup navbar
  function render() {
    var mount = document.getElementById('site-navbar');
    if (!mount) return;
    var current = activePage();

    var linkHtml = LINKS.map(function (l) {
      var active = l.page === current;
      return '<li><a class="nv-link' + (active ? ' is-active' : '') + '" href="' + LO.url(l.href) + '"' +
        (active ? ' aria-current="page"' : '') + '>' + l.label + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<header class="nv" id="nv">' +
        '<div class="container nv-inner">' +
          '<a class="nv-logo" href="' + LO.url('index.html') + '" aria-label="LongOutdoor — Beranda">' +
            '<img src="' + LO.url('assets/images/logo-mark.svg') + '" alt="" width="40" height="40">' +
            '<span class="nv-logo-text">Long<b>Outdoor</b></span>' +
          '</a>' +
          '<nav class="nv-menu" id="nv-menu" aria-label="Navigasi utama">' +
            '<ul class="nv-links">' + linkHtml + '</ul>' +
            '<form class="nv-search" id="nv-search" role="search" action="' + LO.url('pages/catalog.html') + '" method="get">' +
              '<label class="sr-only" for="nv-search-input">Cari perlengkapan</label>' +
              '<input id="nv-search-input" class="nv-search-input" type="search" name="q" placeholder="Cari tenda, carrier…" autocomplete="off">' +
              '<button class="nv-search-btn" type="submit" aria-label="Cari">' + LO.icons.search + '</button>' +
            '</form>' +
          '</nav>' +
          '<div class="nv-actions">' +
            // [A07] Ikon keranjang + badge jumlah
            '<a class="nv-cart" href="' + LO.url('pages/cart.html') + '" aria-label="Keranjang belanja">' +
              LO.icons.cart + '<span class="nv-badge" id="nv-badge" hidden>0</span>' +
            '</a>' +
            // [A06] Tombol menu mobile
            '<button class="nv-toggle" id="nv-toggle" type="button" aria-expanded="false" aria-controls="nv-menu" aria-label="Buka menu">' +
              '<span class="nv-ico-open">' + LO.icons.menu + '</span>' +
              '<span class="nv-ico-close">' + LO.icons.close + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="nv-backdrop" id="nv-backdrop"></div>';
  }

  // [A06] Menu mobile: buka/tutup, klik luar, tombol Esc
  function initMobileMenu() {
    var toggle = document.getElementById('nv-toggle');
    var menu = document.getElementById('nv-menu');
    var backdrop = document.getElementById('nv-backdrop');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      document.body.classList.toggle('nv-lock', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });
    backdrop.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  // [A07] Badge keranjang (membaca LO.cart bila tersedia)
  function updateBadge() {
    var badge = document.getElementById('nv-badge');
    if (!badge) return;
    var n = LO.cart ? LO.cart.count() : 0;
    badge.textContent = n > 99 ? '99+' : n;
    badge.hidden = n === 0;
    if (n > 0) {
      badge.classList.remove('is-bump');
      void badge.offsetWidth; // restart animasi
      badge.classList.add('is-bump');
    }
  }

  // [A07] Bayangan navbar saat halaman di-scroll
  function initScrollShadow() {
    var nav = document.getElementById('nv');
    if (!nav) return;
    function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // [A05] Isi kolom pencarian navbar dari ?q= (halaman katalog)
  function syncSearchInput() {
    var input = document.getElementById('nv-search-input');
    if (!input) return;
    var m = /[?&]q=([^&]*)/.exec(window.location.search);
    if (m && document.body.getAttribute('data-page') === 'catalog') {
      try { input.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { /* abaikan */ }
    }
  }

/* [A23] */
  LO.loadScript = function (path) {
    var s = document.createElement('script');
    s.src = LO.url(path); s.async = false;
    document.body.appendChild(s);
  };
  LO.loadStyle = function (path) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = LO.url(path);
    document.head.appendChild(l);
  };
/* [/A23] */
  function init() {
    render();
    initMobileMenu();
    initScrollShadow();
    updateBadge();
    syncSearchInput();
    window.addEventListener('lo:cart-updated', updateBadge);
/* [A23] */
    LO.loadStyle('css/theme.css');
    LO.loadScript('js/theme.js');
/* [A29] */
    LO.loadScript('js/ui.js');
/* [/A29] */
/* [/A23] */
  }

  LO.refreshCartBadge = updateBadge;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
