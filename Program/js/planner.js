/* gear planner */
(function () {
  'use strict';
  var LO = window.LO;
  var form = document.getElementById('hm-plan');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var people = Math.min(6, Math.max(1, parseInt(form.elements.people.value, 10) || 1));
    var days = Math.min(14, Math.max(1, parseInt(form.elements.days.value, 10) || 1));
    var tent = people <= 2 ? 'forester-2p' : people <= 4 ? 'ridge-4p' : 'basecamp-6p';
    var plan = [[tent, 1], ['mummy-bag', people], ['sleeping-pad', people]].map(function (x) {
      var p = LO.getProduct(x[0]);
      return { p: p, qty: Math.min(x[1], p.stock) };
    });
    LO.lastPlan = { items: plan, days: days };
    var total = plan.reduce(function (s, x) { return s + x.p.price * x.qty * days; }, 0);
    document.getElementById('hm-plan-out').innerHTML = '<ul>' + plan.map(function (x) {
      return '<li>' + x.qty + ' × ' + LO.escapeHtml(x.p.name) + '</li>';
    }).join('') + '</ul><p><strong>Estimasi: ' + LO.formatRupiah(total) + '</strong></p>';
  });
})();

/* tambah hasil rancana ke keranjang */
(function () {
  'use strict';
  var LO = window.LO;
  var out = document.getElementById('hm-plan-out');
  document.getElementById('hm-plan').addEventListener('submit', function () {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn btn-dark hm-plan-add'; b.textContent = 'Tambah semua ke keranjang';
    out.appendChild(b);
  });
  out.addEventListener('click', function (e) {
    if (!e.target.closest('.hm-plan-add')) return;
    var s = LO.addDays(LO.todayISO(), 1), end = LO.addDays(s, LO.lastPlan.days);
    var failed = LO.lastPlan.items.filter(function (x) { return !LO.cart.add(x.p.id, x.qty, s, end).ok; });
    LO.toast(failed.length ? 'Sebagian barang melebihi stok.' : 'Semua ditambahkan ke keranjang', failed.length ? 'error' : 'success');
  });
})();

