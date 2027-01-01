(function () {
  'use strict';
  var LO = window.LO;
  var form = document.getElementById('promo-form'), info = document.getElementById('promo-info');
  function paint() {
    var d = LO.promo.discount();
    info.innerHTML = d ? 'Potongan ' + LO.promo.code() + ': <strong>-' + LO.formatRupiah(d) + '</strong> <button type="button">Batalkan</button>' : '';
    var t = document.getElementById('cr-total') || document.getElementById('co-total');
    if (t) t.textContent = LO.formatRupiah(LO.cart.total());
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var res = LO.promo.apply(form.elements.code.value);
    LO.toast(res.message, res.ok ? 'success' : 'error');
    paint();
  });
  info.addEventListener('click', function (e) { if (e.target.closest('button')) { LO.promo.remove(); paint(); } });
  window.addEventListener('lo:cart-updated', paint);
  document.addEventListener('click', function () { setTimeout(paint, 0); });
  document.addEventListener('change', function () { setTimeout(paint, 0); });
  document.addEventListener('DOMContentLoaded', paint);
  paint();
})();
