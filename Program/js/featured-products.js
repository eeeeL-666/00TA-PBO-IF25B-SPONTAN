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

    // Tambah cepat: 1 unit, mulai besok selama 2 hari
  function quickAdd(btn) {
    if (!LO.cart) { LO.toast('Keranjang belum siap, muat ulang halaman.', 'error'); return; }
    var id = btn.getAttribute('data-id');
    var start = LO.addDays(LO.todayISO(), 1);
    var end = LO.addDays(start, 2);
    var res = LO.cart.add(id, 1, start, end);
    if (!res.ok) { LO.toast(res.message, 'error'); return; }
    var p = LO.getProduct(id);
    LO.toast(p.name + ' masuk keranjang (2 hari, mulai ' + LO.formatDate(start) + ')', 'success');
    btn.classList.add('is-done');
    btn.innerHTML = LO.icons.check + 'Ditambah';
    setTimeout(function () {
      btn.classList.remove('is-done');
      btn.innerHTML = LO.icons.cart + 'Sewa';
    }, 1600);
  }

  function init() {
    var grid = document.getElementById('hm-fp-grid');
    if (!grid || !LO.featuredProducts) return;
    var list = LO.featuredProducts().slice(0, 8);
    grid.innerHTML = list.map(card).join('');
    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.hm-fp-add');
      if (btn) quickAdd(btn);
    });
    if (LO.observeReveal) LO.observeReveal(grid);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

