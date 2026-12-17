(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var form, ctl;

  // Ringkasan pesanan
  function renderSummary() {
    var items = LO.cart.getItems();
    document.getElementById('co-items').innerHTML = items.map(function (it) {
      var p = LO.getProduct(it.id);
      return '<li class="co-item">' +
        '<img src="' + LO.url(p.images[0]) + '" alt="">' +
        '<div><strong>' + LO.escapeHtml(p.name) + '</strong>' +
        '<small>' + it.qty + ' unit × ' + LO.cart.days(it) + ' hari</small></div>' +
        '<span>' + LO.formatRupiah(LO.cart.lineTotal(it)) + '</span>' +
      '</li>';
    }).join('');
    document.getElementById('co-subtotal').textContent = LO.formatRupiah(LO.cart.subtotal());
    document.getElementById('co-fee').textContent = LO.formatRupiah(LO.cart.serviceFee());
    document.getElementById('co-total').textContent = LO.formatRupiah(LO.cart.total());
  }

   // Aturan validasi tanggal bergantung satu sama lain
  function endAfterStart() {
    return function (v) {
      var s = form.elements.start.value;
      if (!v) return 'Tanggal kembali wajib diisi.';
      if (s && v <= s) return 'Tanggal kembali harus setelah tanggal mulai.';
      return '';
    };
  }
