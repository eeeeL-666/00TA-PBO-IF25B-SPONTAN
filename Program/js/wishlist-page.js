/* [J27] */
(function () {
  'use strict';
  var LO = window.LO;
  var grid = document.getElementById('wl-grid');
  function render() {
    var list = LO.wishlist.items().map(LO.getProduct);
    grid.innerHTML = list.length ? list.map(LO.renderProductCard).join('') :
      '<p>Wishlist masih kosong. <a href="catalog.html"><strong>Buka katalog</strong></a></p>';
  }
  window.addEventListener('lo:wishlist-updated', render);
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.pc-add');
    if (!b) return;
    var s = LO.addDays(LO.todayISO(), 1);
    var res = LO.cart.add(b.getAttribute('data-id'), 1, s, LO.addDays(s, 2));
    LO.toast(res.ok ? 'Ditambahkan ke keranjang' : res.message, res.ok ? 'success' : 'error');
  });
  render();
})();
/* [/J27] */

/* [J28] */
(function () {
  'use strict';
  var LO = window.LO;
  var btn = document.getElementById('wl-all');
  function sync() { btn.hidden = !LO.wishlist.items().length; }
  btn.addEventListener('click', function () {
    var s = LO.addDays(LO.todayISO(), 1), e = LO.addDays(s, 2);
    var n = LO.wishlist.items().filter(function (id) { return LO.cart.add(id, 1, s, e).ok; }).length;
    LO.toast(n + ' barang ditambahkan', 'success');
  });
  window.addEventListener('lo:wishlist-updated', sync);
  sync();
})();
/* [/J28] */
