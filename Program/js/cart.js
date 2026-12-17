(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var KEY = 'longoutdoor_cart_v1';
  var SERVICE_FEE = 5000; // [G16] biaya layanan flat per pesanan

  // Baca & bersihkan data dari localStorage
  function load() {
    var raw = LO.storage.get(KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (it) {
      return it && LO.getProduct(it.id) && it.qty > 0 && it.start && it.end;
    }).map(function (it) {
      var p = LO.getProduct(it.id);
      it.qty = Math.min(Math.max(parseInt(it.qty, 10) || 1, 1), p.stock);
      return it;
    });
  }

  var items = load();

  function save() {
    LO.storage.set(KEY, items);
    try {
      window.dispatchEvent(new CustomEvent('lo:cart-updated', { detail: { count: cart.count() } }));
    } catch (e) { /* browser lama */ }
  }

  function uid() {
    return 'ci_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  var cart = (LO.cart = {
    // [G10] Akses data
    getItems: function () { return items.slice(); },
    isEmpty: function () { return items.length === 0; },
    count: function () {
      return items.reduce(function (n, it) { return n + it.qty; }, 0);
    },

        // Lama sewa: minimal 1 hari
    days: function (it) {
      return Math.max(1, LO.diffDays(it.start, it.end));
    },

     // Tambah ke keranjang (gabung jika produk & tanggal sama)
    add: function (id, qty, start, end) {
      var p = LO.getProduct(id);
      if (!p) return { ok: false, message: 'Produk tidak ditemukan.' };
      qty = parseInt(qty, 10) || 1;
      var found = null;
      items.forEach(function (it) {
        if (it.id === id && it.start === start && it.end === end) found = it;
      });
      var current = found ? found.qty : 0;
      if (current + qty > p.stock) {
        return { ok: false, message: 'Stok ' + p.name + ' hanya tersedia ' + p.stock + ' unit.' };
      }
      if (found) found.qty += qty;
      else items.push({ uid: uid(), id: id, qty: qty, start: start, end: end });
      save();
      return { ok: true };
    },

    // Ubah jumlah (dibatasi 1..stok)
    setQty: function (itemUid, qty) {
      qty = parseInt(qty, 10);
      if (isNaN(qty)) return { ok: false, message: 'Jumlah tidak valid.' };
      var res = { ok: true };
      items.forEach(function (it) {
        if (it.uid !== itemUid) return;
        var p = LO.getProduct(it.id);
        if (qty < 1) qty = 1;
        if (qty > p.stock) { qty = p.stock; res = { ok: false, message: 'Stok maksimal ' + p.stock + ' unit.' }; }
        it.qty = qty;
      });
      save();
      return res;
    },

    // Hapus item & kosongkan
    remove: function (itemUid) {
      items = items.filter(function (it) { return it.uid !== itemUid; });
      save();
    },
    clear: function () {
      items = [];
      save();
    },

    // Samakan periode sewa semua item (dipakai checkout)
    setPeriodAll: function (start, end) {
      items.forEach(function (it) { it.start = start; it.end = end; });
      save();
    },

    // Perhitungan harga
    lineTotal: function (it) {
      var p = LO.getProduct(it.id);
      return p.price * it.qty * cart.days(it);
    },
    subtotal: function () {
      return items.reduce(function (sum, it) { return sum + cart.lineTotal(it); }, 0);
    },
    serviceFee: function () { return items.length ? SERVICE_FEE : 0; },
    total: function () { return cart.subtotal() + cart.serviceFee(); },
    earliestStart: function () {
      return items.reduce(function (min, it) { return !min || it.start < min ? it.start : min; }, '');
    },
    latestEnd: function () {
      return items.reduce(function (max, it) { return !max || it.end > max ? it.end : max; }, '');
    }
  });

    // Sinkron antar tab browser
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) {
      items = load();
      try { window.dispatchEvent(new CustomEvent('lo:cart-updated')); } catch (err) { /* abaikan */ }
    }
  });
})();
