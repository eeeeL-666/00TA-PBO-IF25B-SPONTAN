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
