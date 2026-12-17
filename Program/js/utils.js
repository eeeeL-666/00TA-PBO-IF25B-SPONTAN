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

   // Helper tanggal (format ISO lokal YYYY-MM-DD, tanpa masalah zona waktu)
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  LO.toISO = function (d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  LO.todayISO = function () { return LO.toISO(new Date()); };
  LO.addDays = function (iso, n) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2] + n);
    return LO.toISO(d);
  };
  LO.diffDays = function (a, b) {
    var pa = a.split('-'), pb = b.split('-');
    var da = Date.UTC(+pa[0], +pa[1] - 1, +pa[2]);
    var db = Date.UTC(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((db - da) / 86400000);
  };
  LO.formatDate = function (iso) {
    if (!iso) return '-';
    var p = iso.split('-');
    var bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return +p[2] + ' ' + bulan[+p[1] - 1] + ' ' + p[0];
  };

