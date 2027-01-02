/* [J35] */
(function () {
  'use strict';
  var LO = window.LO;
  var grid = document.getElementById('cg-grid'), btn = document.getElementById('cg-view');
  LO.setView = function (list) {
    grid.classList.toggle('is-list', list);
    btn.setAttribute('aria-pressed', list);
    btn.textContent = list ? 'Tampilan grid' : 'Tampilan daftar';
  };
  btn.addEventListener('click', function () { LO.setView(!grid.classList.contains('is-list')); });
})();
/* [/J35] */

/* [J36] */
(function () {
  'use strict';
  var LO = window.LO;
  var grid = document.getElementById('cg-grid');
  LO.setView(LO.storage.get('longoutdoor_view', 'grid') === 'list');
  document.getElementById('cg-view').addEventListener('click', function () {
    LO.storage.set('longoutdoor_view', grid.classList.contains('is-list') ? 'list' : 'grid');
  });
})();
/* [/J36] */

/* [J37] */
(function () {
  'use strict';
  var LO = window.LO;
  var sel = document.getElementById('cg-rating');
  sel.addEventListener('change', function () { LO.catalogState.minRating = Number(sel.value); LO.applyCatalog(); });
  function reset() { sel.value = '0'; LO.catalogState.minRating = 0; LO.applyCatalog(); }
  document.getElementById('cg-reset').addEventListener('click', reset);
  document.getElementById('cg-reset-empty').addEventListener('click', reset);
})();
/* [/J37] */

/* [J38] */
(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('cg-ready');
  box.addEventListener('change', function () { LO.catalogState.ready = box.checked; LO.applyCatalog(); });
  function reset() { box.checked = false; LO.catalogState.ready = false; LO.applyCatalog(); }
  document.getElementById('cg-reset').addEventListener('click', reset);
  document.getElementById('cg-reset-empty').addEventListener('click', reset);
})();
/* [/J38] */

/* [J39] */
(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('cg-chips'), grid = document.getElementById('cg-grid');
  function click(sel) { var n = document.querySelector(sel); if (n) n.click(); }
  function change(id, fn) { var n = document.getElementById(id); fn(n); n.dispatchEvent(new Event('change')); }
  function render() {
    var s = LO.catalogState, chips = [];
    if (s.q) chips.push(['q', 'Cari: ' + s.q]);
    if (s.category !== 'all') chips.push(['category', LO.categoryName(s.category)]);
    if (s.maxPrice) chips.push(['price', '≤ ' + LO.formatRupiah(s.maxPrice)]);
    if (s.minRating) chips.push(['rating', 'Rating ' + s.minRating + '+']);
    if (s.ready) chips.push(['ready', 'Stok banyak']);
    box.innerHTML = chips.map(function (c) {
      return '<button type="button" data-chip="' + c[0] + '">' + LO.escapeHtml(c[1]) + ' &times;</button>';
    }).join('');
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]');
    if (!b) return;
    var k = b.getAttribute('data-chip');
    if (k === 'q') click('#cg-search-clear');
    if (k === 'category') click('#cg-cats [data-cat="all"]');
    if (k === 'price') { var p = document.getElementById('cg-price'); p.value = p.max; p.dispatchEvent(new Event('input')); }
    if (k === 'rating') change('cg-rating', function (n) { n.value = '0'; });
    if (k === 'ready') change('cg-ready', function (n) { n.checked = false; });
  });
  new MutationObserver(render).observe(document.getElementById('cg-count'), { childList: true, subtree: true });
  render();
})();
/* [/J39] */

/* [J40] */
(function () {
  'use strict';
  var LO = window.LO;
  var params = new URLSearchParams(window.location.search);
  var initial = { rating: params.get('rating'), ready: params.get('ready') === '1' };
  function write() {
    var p = new URLSearchParams(window.location.search), s = LO.catalogState;
    if (s.minRating) p.set('rating', s.minRating); else p.delete('rating');
    if (s.ready) p.set('ready', '1'); else p.delete('ready');
    var qs = p.toString();
    try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) {}
  }
  new MutationObserver(write).observe(document.getElementById('cg-count'), { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () {
    var sel = document.getElementById('cg-rating'), box = document.getElementById('cg-ready');
    if (initial.rating === '4.5' || initial.rating === '4.8') { sel.value = initial.rating; sel.dispatchEvent(new Event('change')); }
    if (initial.ready) { box.checked = true; box.dispatchEvent(new Event('change')); }
  });
})();
/* [/J40] */
