(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Root path: "" untuk index.html, "../" untuk halaman di /pages
  LO.root = function () {
    return document.body.getAttribute('data-root') || '';
  };
  LO.url = function (path) {
    return LO.root() + path;
  };
  LO.productUrl = function (id) {
    return LO.url('pages/product-detail.html?id=' + encodeURIComponent(id));
  };

    // Format rupiah: 45000 -> "Rp 45.000"
  LO.formatRupiah = function (n) {
    return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
  };

    // DOM helper
  LO.qs = function (sel, root) { return (root || document).querySelector(sel); };
  LO.qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  LO.escapeHtml = function (str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  LO.debounce = function (fn, wait) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  };

   // Helper tanggal (format ISO lokal YYYY-MM-DD, tanpa masalah zona waktu)
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  LO.toISO = function (d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  LO.todayISO = function () { return LO.toISO(new Date()); };
  LO.addDays = function (iso, n) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2] + n);
    return LO.toISO(d);
  };
  LO.diffDays = function (a, b) {
    var pa = a.split('-'), pb = b.split('-');
    var da = Date.UTC(+pa[0], +pa[1] - 1, +pa[2]);
    var db = Date.UTC(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((db - da) / 86400000);
  };
  LO.formatDate = function (iso) {
    if (!iso) return '-';
    var p = iso.split('-');
    var bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return +p[2] + ' ' + bulan[+p[1] - 1] + ' ' + p[0];
  };

    // Ikon SVG inline (stroke ikon, 24x24)
  function ico(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }
  LO.icons = {
    cart: ico('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>'),
    search: ico('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    menu: ico('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    close: ico('<path d="M18 6 6 18M6 6l12 12"/>'),
    check: ico('<path d="M20 6 9 17l-5-5"/>'),
    plus: ico('<path d="M12 5v14M5 12h14"/>'),
    minus: ico('<path d="M5 12h14"/>'),
    trash: ico('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6M14 11v6"/>'),
    arrow: ico('<path d="M5 12h14M13 5l7 7-7 7"/>'),
    shield: ico('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
    truck: ico('<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'),
    tag: ico('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>'),
    support: ico('<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-7h3zM3 19a2 2 0 0 0 2 2h1v-7H3z"/>'),
    phone: ico('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    mail: ico('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    pin: ico('<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
    clock: ico('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    calendar: ico('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
    filter: ico('<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>'),
    mountain: ico('<path d="m8 3 4 8 5-5 5 15H2z"/>'),
    heart: ico('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
    users: ico('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    box: ico('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>')
  };
  LO.stars = function (rating) {
    var out = '<span class="stars" aria-label="Rating ' + rating + ' dari 5">';
    for (var i = 1; i <= 5; i++) {
      out += '<span style="opacity:' + (i <= Math.round(rating) ? 1 : .25) + '">' + LO.icons.star + '</span>';
    }
    return out + '</span>';
  };

    // Toast notification
  LO.toast = function (message, type) {
    var box = document.getElementById('lo-toast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'lo-toast';
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    var item = document.createElement('div');
    item.className = 'lo-toast-item' + (type ? ' is-' + type : '');
    item.setAttribute('role', 'status');
    item.textContent = message;
    box.appendChild(item);
    setTimeout(function () {
      item.classList.add('is-leaving');
      setTimeout(function () { if (item.parentNode) item.parentNode.removeChild(item); }, 320);
    }, 2800);
  };

    //  Aman terhadap localStorage yang diblokir browser
  LO.storage = {
    _mem: {},
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return this._mem.hasOwnProperty(key) ? this._mem[key] : fallback;
      }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); }
      catch (e) { this._mem[key] = value; }
    },
    remove: function (key) {
      try { window.localStorage.removeItem(key); } catch (e) { /* abaikan */ }
      delete this._mem[key];
    }
  };
})();

