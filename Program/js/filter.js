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

   //  Slider harga
  function bindPrice(slider, output, onChange) {
    var b = priceBounds();
    slider.min = b.min;
    slider.max = b.max;
    slider.step = 5000;
    function label(v) { return Number(v) >= b.max ? 'Semua harga' : '≤ ' + LO.formatRupiah(v) + ' / hari'; }
    slider.addEventListener('input', function () {
      output.textContent = label(slider.value);
      onChange(Number(slider.value) >= b.max ? 0 : Number(slider.value));
    });
    return {
      set: function (v) {
        slider.value = v ? v : b.max;
        output.textContent = label(slider.value);
      }
    };
  }

  LO.filter = {
    matches: matches,
    matchesCategory: matchesCategory,
    matchesPrice: matchesPrice,
    priceBounds: priceBounds,
    renderCategories: renderCategories,
    bindCategories: bindCategories,
    bindPrice: bindPrice
  };
})();
