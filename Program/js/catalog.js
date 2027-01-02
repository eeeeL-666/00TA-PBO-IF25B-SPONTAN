<<<<<<< HEAD
=======
/* ==========================================================================
   LongOutdoor — catalog.js  (orkestrator halaman katalog)
   Pemilik: Ajijah  |  Commit terkait: J10, J11, J18, J19, J20, J21, J22
   Menggabungkan modul search.js, filter.js, sorting.js, product-card.js.
   ========================================================================== */
>>>>>>> aziza
(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var PAGE_SIZE = 9; // [J20]

  var state = { q: '', category: 'all', maxPrice: 0, sort: 'default', limit: PAGE_SIZE };
  var el = {};
  var searchCtl, priceCtl;

<<<<<<< HEAD
  // Baca state dari URL (?q=&category=&sort=&max=)
=======
/* [J37] */
  LO.catalogState = state;
  state.minRating = 0;
  LO.extraMatch = function (p) { return p.rating >= state.minRating; };
  LO.applyCatalog = function () { apply(true); };
/* [/J37] */
/* [J38] */
  state.ready = false;
  var ratingMatch = LO.extraMatch;
  LO.extraMatch = function (p) { return ratingMatch(p) && (!state.ready || p.stock >= 5); };
/* [/J38] */
  // [J19] Baca state dari URL (?q=&category=&sort=&max=)
>>>>>>> aziza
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
<<<<<<< HEAD
   // Tulis state ke URL tanpa reload
=======

  // [J19] Tulis state ke URL tanpa reload
>>>>>>> aziza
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

<<<<<<< HEAD
 //  Terapkan semua filter dan render
=======
  // [J10] Terapkan semua filter dan render
>>>>>>> aziza
  function apply(resetLimit) {
    if (resetLimit) state.limit = PAGE_SIZE;

    var searched = LO.products.filter(function (p) { return LO.search.matches(p, state.q); });
    var priced = searched.filter(function (p) { return LO.filter.matchesPrice(p, state.maxPrice); });
<<<<<<< HEAD
  //  Hitung jumlah produk per kategori
=======

/* [J37] */
    priced = priced.filter(LO.extraMatch);
/* [/J37] */
    // [J15] Hitung jumlah produk per kategori
>>>>>>> aziza
    var counts = { all: priced.length };
    LO.categories.forEach(function (c) {
      counts[c.id] = priced.filter(function (p) { return p.category === c.id; }).length;
    });
    LO.filter.renderCategories(el.cats, state.category, counts);

    var list = priced.filter(function (p) { return LO.filter.matchesCategory(p, state.category); });
    list = LO.sorting.sort(list, state.sort);

    var visible = list.slice(0, state.limit);
    el.grid.innerHTML = visible.map(LO.renderProductCard).join('');

<<<<<<< HEAD
    //  Jumlah hasil
=======
    // [J11] Jumlah hasil
>>>>>>> aziza
    el.count.innerHTML = list.length
      ? 'Menampilkan <strong>' + visible.length + '</strong> dari <strong>' + list.length + '</strong> produk'
      : 'Tidak ada produk yang cocok';

<<<<<<< HEAD
     //  Empty state
    el.empty.hidden = list.length !== 0;
    el.grid.hidden = list.length === 0;

     //  Tombol "lebih banyak"
=======
    // [J18] Empty state
    el.empty.hidden = list.length !== 0;
    el.grid.hidden = list.length === 0;

    // [J20] Tombol "lebih banyak"
>>>>>>> aziza
    el.moreWrap.hidden = list.length <= state.limit;

    writeUrl();
  }
<<<<<<< HEAD
  //  Reset seluruh filter
=======

  // [J21] Reset seluruh filter
>>>>>>> aziza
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

<<<<<<< HEAD
    //  Tambah cepat dari kartu (1 unit, mulai besok 2 hari)
=======
  // [J10] Tambah cepat dari kartu (1 unit, mulai besok 2 hari)
>>>>>>> aziza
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

<<<<<<< HEAD
    //  Drawer filter di mobile
=======
  // [J22] Drawer filter di mobile
>>>>>>> aziza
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

<<<<<<< HEAD
     searchCtl = LO.search.bind({
=======
    searchCtl = LO.search.bind({
>>>>>>> aziza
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
<<<<<<< HEAD

=======
>>>>>>> aziza
