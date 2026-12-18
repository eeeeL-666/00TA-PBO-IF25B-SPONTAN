(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var PAGE_SIZE = 9; // [J20]

  var state = { q: '', category: 'all', maxPrice: 0, sort: 'default', limit: PAGE_SIZE };
  var el = {};
  var searchCtl, priceCtl;

  // Baca state dari URL (?q=&category=&sort=&max=)
  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    var cat = params.get('category');
    var sort = params.get('sort');
    var max = parseInt(params.get('max'), 10);
    if (q) state.q = q;
    if (cat && (cat === 'all' || LO.getCategory(cat))) state.category = cat;
    if (sort && LO.sorting.isValid(sort)) state.sort = sort;
    if (max > 0) state.maxPrice = max;
  }
   // Tulis state ke URL tanpa reload
  function writeUrl() {
    var params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.category !== 'all') params.set('category', state.category);
    if (state.sort !== 'default') params.set('sort', state.sort);
    if (state.maxPrice) params.set('max', state.maxPrice);
    var qs = params.toString();
    try {
      window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
    } catch (e) { /* file:// pada beberapa browser — abaikan */ }
  }

 //  Terapkan semua filter dan render
  function apply(resetLimit) {
    if (resetLimit) state.limit = PAGE_SIZE;

    var searched = LO.products.filter(function (p) { return LO.search.matches(p, state.q); });
    var priced = searched.filter(function (p) { return LO.filter.matchesPrice(p, state.maxPrice); });
  //  Hitung jumlah produk per kategori
    var counts = { all: priced.length };
    LO.categories.forEach(function (c) {
      counts[c.id] = priced.filter(function (p) { return p.category === c.id; }).length;
    });
    LO.filter.renderCategories(el.cats, state.category, counts);

    var list = priced.filter(function (p) { return LO.filter.matchesCategory(p, state.category); });
    list = LO.sorting.sort(list, state.sort);

    var visible = list.slice(0, state.limit);
    el.grid.innerHTML = visible.map(LO.renderProductCard).join('');

    //  Jumlah hasil
    el.count.innerHTML = list.length
      ? 'Menampilkan <strong>' + visible.length + '</strong> dari <strong>' + list.length + '</strong> produk'
      : 'Tidak ada produk yang cocok';

     //  Empty state
    el.empty.hidden = list.length !== 0;
    el.grid.hidden = list.length === 0;

     //  Tombol "lebih banyak"
    el.moreWrap.hidden = list.length <= state.limit;

    writeUrl();
  }
  //  Reset seluruh filter
  function resetAll() {
    state.q = '';
    state.category = 'all';
    state.maxPrice = 0;
    state.sort = 'default';
    searchCtl.set('');
    priceCtl.set(0);
    el.sort.value = 'default';
    apply(true);
  }

    //  Tambah cepat dari kartu (1 unit, mulai besok 2 hari)
  function quickAdd(btn) {
    if (!LO.cart) { LO.toast('Keranjang belum tersedia.', 'error'); return; }
    var id = btn.getAttribute('data-id');
    var start = LO.addDays(LO.todayISO(), 1);
    var res = LO.cart.add(id, 1, start, LO.addDays(start, 2));
    if (!res.ok) { LO.toast(res.message, 'error'); return; }
    LO.toast(LO.getProduct(id).name + ' ditambahkan ke keranjang', 'success');
    btn.classList.add('is-done');
    btn.innerHTML = LO.icons.check;
    setTimeout(function () { btn.classList.remove('is-done'); btn.innerHTML = LO.icons.cart; }, 1500);
  }

    //  Drawer filter di mobile
  function setDrawer(open) {
    el.sidebar.classList.toggle('is-open', open);
    el.overlay.classList.toggle('is-open', open);
    document.body.classList.toggle('nv-lock', open);
  }

  function init() {
    el.cats = document.getElementById('cg-cats');
    el.grid = document.getElementById('cg-grid');
    el.count = document.getElementById('cg-count');
    el.empty = document.getElementById('cg-empty');
    el.moreWrap = document.getElementById('cg-more-wrap');
    el.sort = document.getElementById('cg-sort');
    el.sidebar = document.getElementById('cg-sidebar');
    el.overlay = document.getElementById('cg-overlay');
    if (!el.grid || !LO.products) return;

    document.querySelector('.cg-search-ico').innerHTML = LO.icons.search;
    document.getElementById('cg-empty-ico').innerHTML = LO.icons.search;
    document.getElementById('cg-filter-open').innerHTML = LO.icons.filter + ' Filter';

    LO.sorting.fillSelect(el.sort);
    readUrl();

     searchCtl = LO.search.bind({
      input: document.getElementById('cg-search'),
      clear: document.getElementById('cg-search-clear'),
      onChange: function (v) { state.q = v.trim(); apply(true); }
    });
    searchCtl.set(state.q);

    priceCtl = LO.filter.bindPrice(
      document.getElementById('cg-price'),
      document.getElementById('cg-price-out'),
      function (v) { state.maxPrice = v; apply(true); }
    );
    priceCtl.set(state.maxPrice);

    LO.filter.bindCategories(el.cats, function (id) {
      state.category = id;
      apply(true);
      setDrawer(false);
    });

    el.sort.value = state.sort;
    el.sort.addEventListener('change', function () { state.sort = el.sort.value; apply(true); });

    document.getElementById('cg-more').addEventListener('click', function () {
      state.limit += PAGE_SIZE;
      apply(false);
    });
    document.getElementById('cg-reset').addEventListener('click', function () { resetAll(); setDrawer(false); });
    document.getElementById('cg-reset-empty').addEventListener('click', resetAll);
    el.grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.pc-add');
      if (btn) quickAdd(btn);
    });

    document.getElementById('cg-filter-open').addEventListener('click', function () { setDrawer(true); });
    document.getElementById('cg-filter-close').addEventListener('click', function () { setDrawer(false); });
    el.overlay.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

    apply(true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

