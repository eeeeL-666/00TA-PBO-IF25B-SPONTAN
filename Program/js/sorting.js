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
