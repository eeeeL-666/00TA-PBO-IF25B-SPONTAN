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
