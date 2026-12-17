(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Root path: "" untuk index.html, "../" untuk halaman di /pages
  LO.root = function () {
    return document.body.getAttribute('data-root') || '';
  };
  LO.url = function (path) {
    return LO.root() + path;
  };
  LO.productUrl = function (id) {
    return LO.url('pages/product-detail.html?id=' + encodeURIComponent(id));
  };

    // Format rupiah: 45000 -> "Rp 45.000"
  LO.formatRupiah = function (n) {
    return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
  };

    // DOM helper
  LO.qs = function (sel, root) { return (root || document).querySelector(sel); };
  LO.qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  LO.escapeHtml = function (str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  LO.debounce = function (fn, wait) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  };
