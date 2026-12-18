(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  //  Cocokkan kategori
  function matchesCategory(p, category) {
    return !category || category === 'all' || p.category === category;
  }

  //  Cocokkan batas harga maksimum
  function matchesPrice(p, maxPrice) {
    return !maxPrice || p.price <= maxPrice;
  }

  function matches(p, state) {
    return matchesCategory(p, state.category) && matchesPrice(p, state.maxPrice);
  }
