(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Markup satu kartu
  function card(p) {
    return '<article class="hm-fp-card reveal">' +
      '<a class="hm-fp-media" href="' + LO.productUrl(p.id) + '" aria-label="Lihat ' + LO.escapeHtml(p.name) + '">' +
        '<img src="' + LO.url(p.images[0]) + '" alt="' + LO.escapeHtml(p.name) + '" loading="lazy">' +
        (p.badge ? '<span class="badge">' + LO.escapeHtml(p.badge) + '</span>' : '') +
      '</a>' +
      '<div class="hm-fp-body">' +
        '<span class="hm-fp-cat">' + LO.escapeHtml(LO.categoryName(p.category)) + '</span>' +
        '<h3 class="hm-fp-name"><a href="' + LO.productUrl(p.id) + '">' + LO.escapeHtml(p.name) + '</a></h3>' +
        '<div class="hm-fp-rate">' + LO.stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' (' + p.reviews + ')</span></div>' +
        '<div class="hm-fp-price">' + LO.formatRupiah(p.price) + ' <small>/ hari</small></div>' +
        '<div class="hm-fp-actions">' +
          '<a class="btn btn-outline btn-sm" href="' + LO.productUrl(p.id) + '">Detail</a>' +
          // [A15] Tombol tambah cepat
          '<button class="btn btn-primary btn-sm hm-fp-add" type="button" data-id="' + p.id + '">' + LO.icons.cart + 'Sewa</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
