/* [J32] */
(function () {
  'use strict';
  var LO = window.LO;
  var wrap = document.getElementById('cmp-wrap');
  LO.renderCompare = function () {
    var list = LO.compare.items().map(LO.getProduct);
    if (!list.length) { wrap.innerHTML = '<p>Belum ada produk dipilih. <a href="catalog.html"><strong>Pilih di katalog</strong></a></p>'; return; }
    var rows = [['Harga / hari', 'price', function (p) { return LO.formatRupiah(p.price); }],
      ['Rating', 'rating', function (p) { return p.rating.toFixed(1); }],
      ['Stok', 'stock', function (p) { return p.stock + ' unit'; }]];
    var keys = [];
    list.forEach(function (p) { Object.keys(p.specs).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    keys.forEach(function (k) { rows.push([k, '', function (p) { return p.specs[k] || '-'; }]); });
    wrap.innerHTML = '<table class="cmp-table"><thead><tr><th></th>' + list.map(function (p) {
      return '<th data-id="' + p.id + '"><img src="' + LO.url(p.images[0]) + '" alt=""><a href="' + LO.productUrl(p.id) + '">' + LO.escapeHtml(p.name) + '</a></th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr data-key="' + r[1] + '"><th scope="row">' + LO.escapeHtml(r[0]) + '</th>' + list.map(function (p) {
        return '<td>' + LO.escapeHtml(r[2](p)) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
    wrap.dispatchEvent(new CustomEvent('lo:compare-rendered'));
  };
  window.addEventListener('lo:compare-updated', LO.renderCompare);
  LO.renderCompare();
})();
/* [/J32] */

/* [J33] */
(function () {
  'use strict';
  var LO = window.LO;
  var wrap = document.getElementById('cmp-wrap');
  function mark() {
    var list = LO.compare.items().map(LO.getProduct);
    if (list.length < 2) return;
    ['price', 'rating', 'stock'].forEach(function (key) {
      var values = list.map(function (p) { return p[key]; });
      var best = (key === 'price' ? Math.min : Math.max).apply(null, values);
      var cells = LO.qsa('tr[data-key="' + key + '"] td', wrap);
      values.forEach(function (v, i) { if (v === best) cells[i].classList.add('is-best'); });
    });
  }
  wrap.addEventListener('lo:compare-rendered', mark);
  mark();
})();
/* [/J33] */

/* [J34] */
(function () {
  'use strict';
  var LO = window.LO;
  var wrap = document.getElementById('cmp-wrap');
  function addButtons() {
    LO.qsa('thead th[data-id]', wrap).forEach(function (th) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-outline btn-sm cmp-del'; b.textContent = 'Hapus';
      th.appendChild(b);
    });
  }
  wrap.addEventListener('click', function (e) {
    var b = e.target.closest('.cmp-del');
    if (b) LO.compare.toggle(b.closest('th').getAttribute('data-id'));
  });
  wrap.addEventListener('lo:compare-rendered', addButtons);
  addButtons();
})();
/* [/J34] */
