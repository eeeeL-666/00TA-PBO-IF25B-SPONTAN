(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var el = {};
  var armed = {}; // [G15] konfirmasi dua langkah per item

  // Markup satu baris barang
  function row(it) {
    var p = LO.getProduct(it.id);
    var d = LO.cart.days(it);
    return '<li class="cr-item" data-uid="' + it.uid + '">' +
      '<a class="cr-thumb" href="' + LO.productUrl(p.id) + '"><img src="' + LO.url(p.images[0]) + '" alt="' + LO.escapeHtml(p.name) + '"></a>' +
      '<div class="cr-info">' +
        '<span class="cr-cat">' + LO.escapeHtml(LO.categoryName(p.category)) + '</span>' +
        '<h3><a href="' + LO.productUrl(p.id) + '">' + LO.escapeHtml(p.name) + '</a></h3>' +
        '<p class="cr-dates">' + LO.icons.calendar + '<span>' + LO.formatDate(it.start) + ' – ' + LO.formatDate(it.end) + ' · ' + d + ' hari</span></p>' +
        '<p class="cr-unit">' + LO.formatRupiah(p.price) + ' / hari</p>' +
      '</div>' +

      // Stepper jumlah
      '<div class="cr-qty" role="group" aria-label="Jumlah ' + LO.escapeHtml(p.name) + '">' +
        '<button type="button" data-act="minus" aria-label="Kurangi jumlah"' + (it.qty <= 1 ? ' disabled' : '') + '>' + LO.icons.minus + '</button>' +
        '<input type="number" min="1" max="' + p.stock + '" value="' + it.qty + '" data-act="input" aria-label="Jumlah">' +
        '<button type="button" data-act="plus" aria-label="Tambah jumlah"' + (it.qty >= p.stock ? ' disabled' : '') + '>' + LO.icons.plus + '</button>' +
      '</div>' +
      '<div class="cr-line">' +
        '<strong>' + LO.formatRupiah(LO.cart.lineTotal(it)) + '</strong>' +

    // Tombol hapus
        '<button class="cr-remove" type="button" data-act="remove" aria-label="Hapus ' + LO.escapeHtml(p.name) + '">' + LO.icons.trash + '<span>Hapus</span></button>' +
      '</div>' +
    '</li>';
  }

    // Render ulang seluruh halaman dari state
  function render() {
    var items = LO.cart.getItems();
    var empty = items.length === 0;
    el.layout.hidden = empty;
    el.empty.hidden = !empty;
    if (empty) return;

    el.list.innerHTML = items.map(row).join('');
    el.count.textContent = LO.cart.count();

    // Ringkasan
    el.subtotal.textContent = LO.formatRupiah(LO.cart.subtotal());
    el.fee.textContent = LO.formatRupiah(LO.cart.serviceFee());
    el.total.textContent = LO.formatRupiah(LO.cart.total());
  }

  function onListClick(e) {
    var btn = e.target.closest('[data-act]');
    if (!btn || btn.tagName === 'INPUT') return;
    var li = btn.closest('.cr-item');
    var uid = li.getAttribute('data-uid');
    var item = LO.cart.getItems().filter(function (i) { return i.uid === uid; })[0];
    if (!item) return;
    var act = btn.getAttribute('data-act');

    if (act === 'plus' || act === 'minus') {
      var res = LO.cart.setQty(uid, item.qty + (act === 'plus' ? 1 : -1));
      if (!res.ok && res.message) LO.toast(res.message, 'error');
      render();
    } else if (act === 'remove') {

      // Klik pertama meminta konfirmasi, klik kedua menghapus
      if (!armed[uid]) {
        armed[uid] = true;
        btn.classList.add('is-armed');
        btn.querySelector('span').textContent = 'Yakin?';
        setTimeout(function () {
          delete armed[uid];
          if (btn.isConnected) { btn.classList.remove('is-armed'); btn.querySelector('span').textContent = 'Hapus'; }
        }, 3000);
        return;
      }
      delete armed[uid];
      var name = LO.getProduct(item.id).name;
      LO.cart.remove(uid);
      LO.toast(name + ' dihapus dari keranjang');
      render();
    }
  }
  // Ketik jumlah manual
  function onListChange(e) {
    var input = e.target.closest('input[data-act="input"]');
    if (!input) return;
    var uid = input.closest('.cr-item').getAttribute('data-uid');
    var res = LO.cart.setQty(uid, input.value);
    if (!res.ok && res.message) LO.toast(res.message, 'error');
    render();
  }

  function init() {
    el.layout = document.getElementById('cr-layout');
    el.empty = document.getElementById('cr-empty');
    el.list = document.getElementById('cr-list');
    el.count = document.getElementById('cr-count');
    el.subtotal = document.getElementById('cr-subtotal');
    el.fee = document.getElementById('cr-fee');
    el.total = document.getElementById('cr-total');
    if (!el.list) return;

    document.getElementById('cr-empty-ico').innerHTML = LO.icons.cart;
    el.list.addEventListener('click', onListClick);
    el.list.addEventListener('change', onListChange);

    var clear = document.getElementById('cr-clear');
    var clearArmed = false;
    clear.addEventListener('click', function () {
      if (!clearArmed) {
        clearArmed = true;
        clear.textContent = 'Klik lagi untuk mengosongkan';
        setTimeout(function () { clearArmed = false; clear.textContent = 'Kosongkan keranjang'; }, 3000);
        return;
      }
      LO.cart.clear();
      clearArmed = false;
      clear.textContent = 'Kosongkan keranjang';
      LO.toast('Keranjang dikosongkan');
      render();
    });

    window.addEventListener('lo:cart-updated', render);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
