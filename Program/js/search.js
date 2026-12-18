(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Normalisasi: huruf kecil, hilangkan spasi berlebih
  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
// Produk cocok jika SEMUA kata pencarian ditemukan di nama/kategori/deskripsi singkat
  function matches(p, query) {
    var q = norm(query);
    if (!q) return true;
    var haystack = norm([p.name, LO.categoryName(p.category), p.short, p.badge || ''].join(' '));
    return q.split(' ').every(function (word) { return haystack.indexOf(word) !== -1; });
  }