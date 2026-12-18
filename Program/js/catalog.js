(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var PAGE_SIZE = 9; // [J20]

  var state = { q: '', category: 'all', maxPrice: 0, sort: 'default', limit: PAGE_SIZE };
  var el = {};
  var searchCtl, priceCtl;

  // Baca state dari URL (?q=&category=&sort=&max=)
  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    var cat = params.get('category');
    var sort = params.get('sort');
    var max = parseInt(params.get('max'), 10);
    if (q) state.q = q;
    if (cat && (cat === 'all' || LO.getCategory(cat))) state.category = cat;
    if (sort && LO.sorting.isValid(sort)) state.sort = sort;
    if (max > 0) state.maxPrice = max;
  }
   // Tulis state ke URL tanpa reload
  function writeUrl() {
    var params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.category !== 'all') params.set('category', state.category);
    if (state.sort !== 'default') params.set('sort', state.sort);
    if (state.maxPrice) params.set('max', state.maxPrice);
    var qs = params.toString();
    try {
      window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
    } catch (e) { /* file:// pada beberapa browser — abaikan */ }
  }

 //  Terapkan semua filter dan render
  function apply(resetLimit) {
    if (resetLimit) state.limit = PAGE_SIZE;

    var searched = LO.products.filter(function (p) { return LO.search.matches(p, state.q); });
    var priced = searched.filter(function (p) { return LO.filter.matchesPrice(p, state.maxPrice); });
