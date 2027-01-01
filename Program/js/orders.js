(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('od-list');
  LO.orders = {
    all: function () { return LO.storage.get('longoutdoor_orders', []); },
    save: function (list) { LO.storage.set('longoutdoor_orders', list); LO.orders.render(); },
    render: function () {
      var list = LO.orders.all().slice().reverse();
      box.innerHTML = list.length ? list.map(function (o) {
        return '<article class="od-card" data-code="' + LO.escapeHtml(o.code) + '"><h3>' + LO.escapeHtml(o.code) + '</h3>' +
          '<p>' + LO.formatDate(o.start) + ' – ' + LO.formatDate(o.end) + ' · <strong>' + LO.formatRupiah(o.total) + '</strong></p></article>';
      }).join('') : '<p>Belum ada pesanan. <a href="catalog.html"><strong>Mulai menyewa</strong></a></p>';
      box.dispatchEvent(new CustomEvent('lo:orders-rendered'));
    }
  };
  LO.orders.render();
})();

(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('od-list');
  function order(el) {
    var code = el.closest('.od-card').getAttribute('data-code');
    return LO.orders.all().filter(function (o) { return o.code === code; })[0];
  }
  function add() {
    LO.qsa('.od-card', box).forEach(function (card) {
      var o = order(card);
      card.insertAdjacentHTML('beforeend', '<details><summary>Rincian</summary><ul>' + o.items.map(function (i) {
        return '<li>' + LO.escapeHtml(i.name) + ' — ' + i.qty + ' × ' + i.days + ' hari: ' + LO.formatRupiah(i.subtotal) + '</li>';
      }).join('') + '</ul><p>Biaya layanan ' + LO.formatRupiah(o.fee) + (o.discount ? ', potongan ' + LO.formatRupiah(o.discount) : '') + '</p></details>');
    });
  }
  box.addEventListener('lo:orders-rendered', add);
  add();
})();

(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('od-list');
  function order(el) {
    var code = el.closest('.od-card').getAttribute('data-code');
    return LO.orders.all().filter(function (o) { return o.code === code; })[0];
  }
  function add() {
    LO.qsa('.od-card', box).forEach(function (card) {
      var o = order(card);
      if (o.cancelled) card.insertAdjacentHTML('beforeend', '<p class="od-tag">Dibatalkan</p>');
      else if (o.start > LO.todayISO()) card.insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-outline btn-sm od-cancel">Batalkan</button> ');
    });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.od-cancel');
    if (!b) return;
    if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Yakin batalkan?'; return; }
    var code = order(b).code;
    LO.orders.save(LO.orders.all().map(function (o) { if (o.code === code) o.cancelled = true; return o; }));
  });
  box.addEventListener('lo:orders-rendered', add);
  add();
})();

(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('od-list');
  function order(el) {
    var code = el.closest('.od-card').getAttribute('data-code');
    return LO.orders.all().filter(function (o) { return o.code === code; })[0];
  }
  function add() {
    LO.qsa('.od-card', box).forEach(function (card) {
      card.insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-primary btn-sm od-again">Pesan lagi</button> ');
    });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.od-again');
    if (!b) return;
    var s = LO.addDays(LO.todayISO(), 1);
    var failed = order(b).items.filter(function (i) { return !LO.cart.add(i.id, i.qty, s, LO.addDays(s, i.days)).ok; });
    LO.toast(failed.length ? 'Sebagian barang melebihi stok.' : 'Masuk ke keranjang', failed.length ? 'error' : 'success');
  });
  box.addEventListener('lo:orders-rendered', add);
  add();
})();

(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('od-list');
  function order(el) {
    var code = el.closest('.od-card').getAttribute('data-code');
    return LO.orders.all().filter(function (o) { return o.code === code; })[0];
  }
  function add() {
    LO.qsa('.od-card', box).forEach(function (card) {
      card.insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-outline btn-sm od-print">Cetak</button>');
    });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.od-print');
    if (!b) return;
    var card = b.closest('.od-card');
    card.querySelector('details').open = true;
    card.classList.add('is-print');
    window.print();
    card.classList.remove('is-print');
  });
  box.addEventListener('lo:orders-rendered', add);
  add();
})();
