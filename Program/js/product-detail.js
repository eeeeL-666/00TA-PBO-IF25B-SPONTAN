(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var product = null;
  var qty = 1;
  var start, end;
  var root;

  // Ambil id dari URL
  function getId() {
    var m = /[?&]id=([^&]*)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : '';
  }

    // State produk tidak ditemukan
  function renderNotFound() {
    document.title = 'Produk tidak ditemukan — LongOutdoor';
    root.innerHTML =
      '<div class="pd-missing">' +
        '<div class="pd-missing-ico">' + LO.icons.search + '</div>' +
        '<h1>Produk tidak ditemukan</h1>' +
        '<p>Tautan yang kamu buka tidak cocok dengan produk mana pun. Mungkin produknya sudah tidak tersedia.</p>' +
        '<a class="btn btn-primary" href="catalog.html">Kembali ke Katalog</a>' +
      '</div>';
  }

    // Tabel spesifikasi
  function specsHtml(specs) {
    return '<table class="pd-specs"><tbody>' + Object.keys(specs).map(function (k) {
      return '<tr><th scope="row">' + LO.escapeHtml(k) + '</th><td>' + LO.escapeHtml(specs[k]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }
