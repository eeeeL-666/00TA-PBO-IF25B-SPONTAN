(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  //  Cocokkan kategori
  function matchesCategory(p, category) {
    return !category || category === 'all' || p.category === category;
  }

  //  Cocokkan batas harga maksimum
  function matchesPrice(p, maxPrice) {
    return !maxPrice || p.price <= maxPrice;
  }

  function matches(p, state) {
    return matchesCategory(p, state.category) && matchesPrice(p, state.maxPrice);
  }
  // Batas bawah/atas harga dari data
  function priceBounds() {
    var prices = LO.products.map(function (p) { return p.price; });
    var max = Math.max.apply(null, prices);
    return { min: 0, max: Math.ceil(max / 5000) * 5000 };
  }
 //  Render daftar kategori + jumlah produk (counts = {id: n, all: n})
  function renderCategories(container, activeId, counts) {
    var items = [{ id: 'all', name: 'Semua Produk' }].concat(LO.categories);
    container.innerHTML = items.map(function (c) {
      var n = counts[c.id] || 0;
      var active = c.id === activeId;
      return '<li><button type="button" class="cg-cat' + (active ? ' is-active' : '') + '" data-cat="' + c.id + '"' +
        ' aria-pressed="' + active + '">' +
        '<span>' + LO.escapeHtml(c.name) + '</span><b>' + n + '</b></button></li>';
    }).join('');
  }
 // Event klik kategori (delegasi)
  function bindCategories(container, onSelect) {
    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cat]');
      if (btn) onSelect(btn.getAttribute('data-cat'));
    });
  }