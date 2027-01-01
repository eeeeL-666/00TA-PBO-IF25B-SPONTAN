/* produk terakhir diliat */
(function () {
  'use strict';
  var LO = window.LO;
  var list = LO.storage.get('longoutdoor_recent', []).map(LO.getProduct).filter(Boolean).slice(0, 4);
  if (!list.length || !LO.renderProductCard) return;
  var grid = document.getElementById('hm-recent-grid');
  grid.innerHTML = list.map(LO.renderProductCard).join('');
  document.getElementById('hm-recent').hidden = false;
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.pc-add');
    if (!b || !LO.cart) return;
    var s = LO.addDays(LO.todayISO(), 1);
    var res = LO.cart.add(b.getAttribute('data-id'), 1, s, LO.addDays(s, 2));
    LO.toast(res.ok ? 'Ditambahkan ke keranjang' : res.message, res.ok ? 'success' : 'error');
  });
})();

/* hapus riwayat di lihat */
(function () {
  'use strict';
  var LO = window.LO;
  document.getElementById('hm-recent-clear').addEventListener('click', function () {
    LO.storage.remove('longoutdoor_recent');
    document.getElementById('hm-recent').hidden = true;
  });
})();