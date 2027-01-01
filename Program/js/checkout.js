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

    // Simpan pesanan, kosongkan keranjang, tampilkan halaman sukses
  function placeOrder() {
    var data = {
      code: orderCode(),
      createdAt: new Date().toISOString(),
      customer: {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim()
      },
      start: form.elements.start.value,
      end: form.elements.end.value,
      method: form.elements.method.value,
      payment: form.elements.payment.value,
      note: form.elements.note.value.trim(),
      items: LO.cart.getItems().map(function (it) {
        var p = LO.getProduct(it.id);
        return { id: it.id, name: p.name, qty: it.qty, price: p.price, days: LO.cart.days(it), subtotal: LO.cart.lineTotal(it) };
      }),
      subtotal: LO.cart.subtotal(),
      fee: LO.cart.serviceFee(),
      discount: LO.promo ? LO.promo.discount() : 0,
      total: LO.cart.total()
          };
    var orders = LO.storage.get('longoutdoor_orders', []);
    orders.push(data);
    LO.storage.set('longoutdoor_orders', orders);
    LO.storage.set('longoutdoor_last_order', data);
    LO.cart.clear();
    showSuccess(data);
  }

  function showSuccess(o) {
    var methodLabel = { ambil: 'Ambil di basecamp', antar: 'Diantar ke alamat' }[o.method] || o.method;
    var payLabel = { transfer: 'Transfer bank', qris: 'QRIS', cod: 'Bayar saat ambil' }[o.payment] || o.payment;
    var box = document.getElementById('co-success');
    box.innerHTML =
      '<div class="co-success-card">' +
        '<div class="co-success-ico">' + LO.icons.check + '</div>' +
        '<h2>Pesanan Berhasil Dibuat!</h2>' +
        '<p>Terima kasih, <strong>' + LO.escapeHtml(o.customer.name) + '</strong>. Konfirmasi akan dikirim ke <strong>' + LO.escapeHtml(o.customer.email) + '</strong>.</p>' +
        '<div class="co-code"><span>Kode pesanan</span><strong id="co-code">' + o.code + '</strong></div>' +
        '<ul class="co-success-list">' + o.items.map(function (i) {
          return '<li><span>' + LO.escapeHtml(i.name) + ' <small>(' + i.qty + ' × ' + i.days + ' hari)</small></span><b>' + LO.formatRupiah(i.subtotal) + '</b></li>';
        }).join('') + '</ul>' +
        '<dl class="co-success-meta">' +
          '<div><dt>Periode sewa</dt><dd>' + LO.formatDate(o.start) + ' – ' + LO.formatDate(o.end) + '</dd></div>' +
          '<div><dt>Pengambilan</dt><dd>' + methodLabel + '</dd></div>' +
          '<div><dt>Pembayaran</dt><dd>' + payLabel + '</dd></div>' +
          '<div><dt>Total</dt><dd class="is-total">' + LO.formatRupiah(o.total) + '</dd></div>' +
        '</dl>' +
        '<p class="co-demo">Ini adalah demo frontend Tahap 1 — belum ada pembayaran atau backend sungguhan.</p>' +
        '<div class="co-success-actions">' +
          '<a class="btn btn-primary" href="catalog.html">Sewa Lagi</a>' +
          '<a class="btn btn-outline" href="../index.html">Kembali ke Beranda</a>' +
        '</div>' +
      '</div>';
    document.getElementById('co-layout').hidden = true;
    document.getElementById('co-empty').hidden = true;
    box.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    form = document.getElementById('co-form');
    if (!form) return;
    document.getElementById('co-empty-ico').innerHTML = LO.icons.cart;

    if (LO.cart.isEmpty()) {
      document.getElementById('co-layout').hidden = true;
      document.getElementById('co-empty').hidden = false;
      return;
    }

    // Tanggal awal diambil dari keranjang
    var today = LO.todayISO();
    form.elements.start.min = today;
    form.elements.start.value = LO.cart.earliestStart() >= today ? LO.cart.earliestStart() : LO.addDays(today, 1);
    var end = LO.cart.latestEnd();
    form.elements.end.value = end > form.elements.start.value ? end : LO.addDays(form.elements.start.value, 2);
    form.elements.end.min = LO.addDays(form.elements.start.value, 1);
    onDateChange();

    renderSummary();
    ctl = LO.formUtil.attach(form, buildSchema(), placeOrder);
    form.elements.start.addEventListener('change', function () { onDateChange(); ctl.validateField('end'); });
    form.elements.end.addEventListener('change', onDateChange);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();


    };
    var orders = LO.storage.get('longoutdoor_orders', []);
    orders.push(data);
    LO.storage.set('longoutdoor_orders', orders);
    LO.storage.set('longoutdoor_last_order', data);
    LO.cart.clear();
    showSuccess(data);
  }

  function showSuccess(o) {
    var methodLabel = { ambil: 'Ambil di basecamp', antar: 'Diantar ke alamat' }[o.method] || o.method;
    var payLabel = { transfer: 'Transfer bank', qris: 'QRIS', cod: 'Bayar saat ambil' }[o.payment] || o.payment;
    var box = document.getElementById('co-success');
    box.innerHTML =
      '<div class="co-success-card">' +
        '<div class="co-success-ico">' + LO.icons.check + '</div>' +
        '<h2>Pesanan Berhasil Dibuat!</h2>' +
        '<p>Terima kasih, <strong>' + LO.escapeHtml(o.customer.name) + '</strong>. Konfirmasi akan dikirim ke <strong>' + LO.escapeHtml(o.customer.email) + '</strong>.</p>' +
        '<div class="co-code"><span>Kode pesanan</span><strong id="co-code">' + o.code + '</strong></div>' +
        '<ul class="co-success-list">' + o.items.map(function (i) {
          return '<li><span>' + LO.escapeHtml(i.name) + ' <small>(' + i.qty + ' × ' + i.days + ' hari)</small></span><b>' + LO.formatRupiah(i.subtotal) + '</b></li>';
        }).join('') + '</ul>' +
        '<dl class="co-success-meta">' +
          '<div><dt>Periode sewa</dt><dd>' + LO.formatDate(o.start) + ' – ' + LO.formatDate(o.end) + '</dd></div>' +
          '<div><dt>Pengambilan</dt><dd>' + methodLabel + '</dd></div>' +
          '<div><dt>Pembayaran</dt><dd>' + payLabel + '</dd></div>' +
          '<div><dt>Total</dt><dd class="is-total">' + LO.formatRupiah(o.total) + '</dd></div>' +
        '</dl>' +
        '<p class="co-demo">Ini adalah demo frontend Tahap 1 — belum ada pembayaran atau backend sungguhan.</p>' +
        '<div class="co-success-actions">' +
          '<a class="btn btn-primary" href="catalog.html">Sewa Lagi</a>' +
          '<a class="btn btn-outline" href="../index.html">Kembali ke Beranda</a>' +
        '</div>' +
      '</div>';
    document.getElementById('co-layout').hidden = true;
    document.getElementById('co-empty').hidden = true;
    box.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    form = document.getElementById('co-form');
    if (!form) return;
    document.getElementById('co-empty-ico').innerHTML = LO.icons.cart;

    if (LO.cart.isEmpty()) {
      document.getElementById('co-layout').hidden = true;
      document.getElementById('co-empty').hidden = false;
      return;
    }

     // Tanggal awal diambil dari keranjang
    var today = LO.todayISO();
    form.elements.start.min = today;
    form.elements.start.value = LO.cart.earliestStart() >= today ? LO.cart.earliestStart() : LO.addDays(today, 1);
    var end = LO.cart.latestEnd();
    form.elements.end.value = end > form.elements.start.value ? end : LO.addDays(form.elements.start.value, 2);
    form.elements.end.min = LO.addDays(form.elements.start.value, 1);
    onDateChange();

    renderSummary();
    ctl = LO.formUtil.attach(form, buildSchema(), placeOrder);
    form.elements.start.addEventListener('change', function () { onDateChange(); ctl.validateField('end'); });
    form.elements.end.addEventListener('change', onDateChange);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
