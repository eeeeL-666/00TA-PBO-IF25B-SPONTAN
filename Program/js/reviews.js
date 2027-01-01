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

(function () {
  'use strict';
  var LO = window.LO;
  if (!LO.reviews) return;
  var form = document.getElementById('rv-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.author.value.trim(), text = form.elements.text.value.trim();
    if (name.length < 3 || text.length < 10) { LO.toast('Nama min. 3 dan ulasan min. 10 karakter.', 'error'); return; }
    var list = LO.reviews.all();
    list.unshift({ rid: 'r' + Date.now(), name: name, text: text, rating: Number(form.elements.rating.value), date: LO.todayISO() });
    LO.reviews.save(list);
    form.reset();
    LO.toast('Terima kasih atas ulasanmu', 'success');
  });
})();

(function () {
  'use strict';
  var LO = window.LO;
  if (!LO.reviews) return;
  var box = document.getElementById('rv-summary');
  function render() {
    var list = LO.reviews.all();
    if (!list.length) { box.innerHTML = ''; return; }
    var avg = list.reduce(function (s, r) { return s + r.rating; }, 0) / list.length;
    box.innerHTML = '<strong>' + avg.toFixed(1) + ' dari 5 (' + list.length + ' ulasan)</strong>' + [5, 4, 3, 2, 1].map(function (n) {
      var k = list.filter(function (r) { return r.rating === n; }).length;
      return '<div>' + n + '★ <progress max="' + list.length + '" value="' + k + '"></progress> ' + k + '</div>';
    }).join('');
  }
  window.addEventListener('lo:reviews-rendered', render);
  render();
})();

(function () {
  'use strict';
  var LO = window.LO;
  if (!LO.reviews) return;
  var ul = document.getElementById('rv-list');
  function add() {
    LO.qsa('li[data-rid]', ul).forEach(function (li) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-outline btn-sm rv-del'; b.textContent = 'Hapus';
      li.appendChild(b);
    });
  }
  ul.addEventListener('click', function (e) {
    var b = e.target.closest('.rv-del');
    if (!b) return;
    var rid = b.closest('li').getAttribute('data-rid');
    LO.reviews.save(LO.reviews.all().filter(function (r) { return r.rid !== rid; }));
  });
  window.addEventListener('lo:reviews-rendered', add);
  add();
})();
