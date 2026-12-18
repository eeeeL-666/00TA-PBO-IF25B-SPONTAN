(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  //  Daftar opsi pengurutan
  var OPTIONS = [
    { key: 'default', label: 'Rekomendasi' },
    { key: 'price-asc', label: 'Harga: Termurah' },
    { key: 'price-desc', label: 'Harga: Termahal' },
    { key: 'rating', label: 'Rating Tertinggi' },
    { key: 'name', label: 'Nama A–Z' }
  ];

// Urutkan salinan array (tidak mengubah data asli)
  function sort(list, key) {
    var out = list.slice();
    var original = LO.products;
    switch (key) {
      case 'price-asc':
        out.sort(function (a, b) { return a.price - b.price || a.name.localeCompare(b.name, 'id'); });
        break;
      case 'price-desc':
        out.sort(function (a, b) { return b.price - a.price || a.name.localeCompare(b.name, 'id'); });
        break;
      case 'rating':
        out.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; });
        break;
      case 'name':
        out.sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
        break;
      default:
        out.sort(function (a, b) { return original.indexOf(a) - original.indexOf(b); });
    }
    return out;
  }

  function isValid(key) {
    return OPTIONS.some(function (o) { return o.key === key; });
  }

  function fillSelect(select) {
    select.innerHTML = OPTIONS.map(function (o) {
      return '<option value="' + o.key + '">' + o.label + '</option>';
    }).join('');
  }

  LO.sorting = { OPTIONS: OPTIONS, sort: sort, isValid: isValid, fillSelect: fillSelect };
})();
