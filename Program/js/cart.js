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