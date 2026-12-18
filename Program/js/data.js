(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  //  Kategori produk
  LO.categories = [
    { id: 'tenda', name: 'Tenda', image: 'assets/images/categories/tenda.svg', desc: 'Dome, A-frame, hingga family tent' },
    { id: 'tas-carrier', name: 'Tas & Carrier', image: 'assets/images/categories/tas-carrier.svg', desc: 'Carrier 60L–80L dan daypack' },
    { id: 'perlengkapan-tidur', name: 'Perlengkapan Tidur', image: 'assets/images/categories/perlengkapan-tidur.svg', desc: 'Sleeping bag, matras, hammock' },
    { id: 'alat-masak', name: 'Alat Masak', image: 'assets/images/categories/alat-masak.svg', desc: 'Kompor, nesting, dan grill' },
    { id: 'penerangan', name: 'Penerangan', image: 'assets/images/categories/penerangan.svg', desc: 'Lentera, headlamp, senter' },
    { id: 'aksesori', name: 'Aksesori', image: 'assets/images/categories/aksesori.svg', desc: 'Trekking pole, poncho, kursi lipat' }
  ];

  function img(slug) {
    return [
      'assets/images/products/' + slug + '-1.svg',
      'assets/images/products/' + slug + '-2.svg',
      'assets/images/products/' + slug + '-3.svg'
    ];
  }