(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_promo';
  var CODES = { NANJAK10: { pct: 10, min: 0 }, BASECAMP20: { pct: 20, min: 200000 } };
  var baseTotal = LO.cart.total;
  LO.promo = {
    code: function () { return LO.storage.get(KEY, ''); },
    discount: function () {
      var c = CODES[LO.promo.code()], sub = LO.cart.subtotal();
      return c && sub >= c.min ? Math.round(sub * c.pct / 100) : 0;
    },
    apply: function (raw) {
      var code = String(raw).trim().toUpperCase(), c = CODES[code];
      if (!c) return { ok: false, message: 'Kode promo tidak dikenal.' };
      if (LO.cart.subtotal() < c.min) return { ok: false, message: 'Minimal subtotal ' + LO.formatRupiah(c.min) + '.' };
      LO.storage.set(KEY, code);
      return { ok: true, message: 'Kode ' + code + ' dipakai.' };
    },
    remove: function () { LO.storage.remove(KEY); }
  };
  LO.cart.total = function () { return baseTotal() - LO.promo.discount(); };
})();
