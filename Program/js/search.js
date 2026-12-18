(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Normalisasi: huruf kecil, hilangkan spasi berlebih
  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
// Produk cocok jika SEMUA kata pencarian ditemukan di nama/kategori/deskripsi singkat
  function matches(p, query) {
    var q = norm(query);
    if (!q) return true;
    var haystack = norm([p.name, LO.categoryName(p.category), p.short, p.badge || ''].join(' '));
    return q.split(' ').every(function (word) { return haystack.indexOf(word) !== -1; });
  }
  //  Pasang event input (debounce) + tombol hapus
  function bind(opts) {
    var input = opts.input, clearBtn = opts.clear;
    if (!input) return;
    var fire = LO.debounce(function () { opts.onChange(input.value); }, 220);
    function syncClear() { if (clearBtn) clearBtn.hidden = input.value.length === 0; }

    input.addEventListener('input', function () { syncClear(); fire(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && input.value) { input.value = ''; syncClear(); opts.onChange(''); }
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        syncClear();
        opts.onChange('');
        input.focus();
      });
    }
    syncClear();
    return { set: function (v) { input.value = v || ''; syncClear(); } };
  }

  LO.search = { matches: matches, bind: bind, normalize: norm };
})();