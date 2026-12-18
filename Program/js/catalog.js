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