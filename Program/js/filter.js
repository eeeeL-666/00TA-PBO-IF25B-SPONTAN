(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  //  Cocokkan kategori
  function matchesCategory(p, category) {
    return !category || category === 'all' || p.category === category;
  }