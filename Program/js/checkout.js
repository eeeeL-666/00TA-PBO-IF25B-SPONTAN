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

    // Skema validasi checkout
  function buildSchema() {
    var V = LO.validators;
    return {
      name: [V.required('Nama lengkap wajib diisi.'), V.minLen(3, 'Nama minimal 3 karakter.'), V.name()],
      email: [V.required('Email wajib diisi.'), V.email()],
      phone: [V.required('Nomor telepon wajib diisi.'), V.phone()],
      address: [V.required('Alamat wajib diisi.'), V.minLen(10, 'Alamat terlalu singkat, tuliskan lebih lengkap (min. 10 karakter).')],
      start: [V.required('Tanggal mulai wajib diisi.'), V.notBeforeToday('Tanggal mulai tidak boleh sebelum hari ini.')],
      end: [endAfterStart()],
      method: [V.required('Pilih metode pengambilan.')],
      payment: [V.required('Pilih metode pembayaran.')],
      note: [V.maxLen(200, 'Catatan maksimal 200 karakter.')],
      agree: [V.checked('Kamu harus menyetujui syarat sewa.')]
    };
  }

    // Ubah periode -> perbarui seluruh item keranjang & ringkasan
  function onDateChange() {
    var s = form.elements.start.value, e = form.elements.end.value;
    if (s) form.elements.end.min = LO.addDays(s, 1);
    if (s && e && e > s && s >= LO.todayISO()) {
      LO.cart.setPeriodAll(s, e);
      renderSummary();
    }
  }

    // Buat kode pesanan
  function orderCode() {
    var d = LO.todayISO().replace(/-/g, '');
    return 'LO-' + d + '-' + String(Math.floor(1000 + Math.random() * 9000));
  }
