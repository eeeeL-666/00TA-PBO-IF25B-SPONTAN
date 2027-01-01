(function () {
  'use strict';
  var LO = window.LO;
  var id = decodeURIComponent((/[?&]id=([^&]*)/.exec(location.search) || [])[1] || '');
  if (!LO.getProduct(id)) return;
  var KEY = 'longoutdoor_reviews';
  LO.reviews = {
    productId: id,
    all: function () { return LO.storage.get(KEY, {})[id] || []; },
    save: function (list) {
      var data = LO.storage.get(KEY, {});
      data[id] = list;
      LO.storage.set(KEY, data);
      LO.reviews.render();
    },
    render: function () {
      var list = LO.reviews.all();
      document.getElementById('rv-list').innerHTML = list.length ? list.map(function (r) {
        return '<li data-rid="' + r.rid + '">' + LO.stars(r.rating) + '<strong>' + LO.escapeHtml(r.name) + '</strong><small>' + LO.formatDate(r.date) + '</small><p>' + LO.escapeHtml(r.text) + '</p></li>';
      }).join('') : '<li>Belum ada ulasan dari perangkat ini.</li>';
      window.dispatchEvent(new CustomEvent('lo:reviews-rendered'));
    }
  };
  document.getElementById('rv').hidden = false;
  LO.reviews.render();
})();
