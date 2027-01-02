/* [J29] */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_compare';
  function read() { return LO.storage.get(KEY, []).filter(LO.getProduct); }
  LO.compare = {
    MAX: 3,
    items: read,
    toggle: function (id) {
      var list = read(), i = list.indexOf(id);
      if (i > -1) list.splice(i, 1);
      else if (list.length >= LO.compare.MAX) return false;
      else list.push(id);
      LO.storage.set(KEY, list);
      window.dispatchEvent(new CustomEvent('lo:compare-updated'));
      return true;
    },
    clear: function () { LO.storage.set(KEY, []); window.dispatchEvent(new CustomEvent('lo:compare-updated')); }
  };
})();
/* [/J29] */

/* [J30] */
(function () {
  'use strict';
  var LO = window.LO;
  function paint() {
    var list = LO.compare.items();
    LO.qsa('#cg-grid .pc[data-id]').forEach(function (card) {
      var b = card.querySelector('.cmp-btn');
      if (!b) {
        b = document.createElement('button');
        b.type = 'button'; b.className = 'cmp-btn';
        card.appendChild(b);
      }
      var on = list.indexOf(card.getAttribute('data-id')) > -1;
      var text = on ? '✓ Dibandingkan' : '+ Bandingkan';
      if (b.textContent !== text) b.textContent = text;
      b.setAttribute('aria-pressed', on);
    });
  }
  var grid = document.getElementById('cg-grid');
  if (!grid) return;
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.cmp-btn');
    if (b && !LO.compare.toggle(b.closest('.pc').getAttribute('data-id'))) LO.toast('Maksimal 3 produk.', 'error');
  });
  window.addEventListener('lo:compare-updated', paint);
  new MutationObserver(paint).observe(grid, { childList: true });
  paint();
})();
/* [/J30] */

/* [J31] */
(function () {
  'use strict';
  var LO = window.LO;
  if (!document.getElementById('cg-grid')) return;
  var bar = document.createElement('div');
  bar.className = 'cmp-bar';
  bar.innerHTML = '<span></span><a class="btn btn-primary btn-sm" href="compare.html">Lihat perbandingan</a><button type="button" class="btn btn-outline btn-sm">Kosongkan</button>';
  document.body.appendChild(bar);
  function update() {
    var n = LO.compare.items().length;
    bar.hidden = n === 0;
    bar.querySelector('span').textContent = n + ' produk dipilih';
  }
  bar.querySelector('button').addEventListener('click', LO.compare.clear);
  window.addEventListener('lo:compare-updated', update);
  update();
})();
/* [/J31] */
