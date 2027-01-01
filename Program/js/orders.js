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
