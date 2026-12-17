(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var product = null;
  var qty = 1;
  var start, end;
  var root;

  // Ambil id dari URL
  function getId() {
    var m = /[?&]id=([^&]*)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : '';
  }

    // State produk tidak ditemukan
  function renderNotFound() {
    document.title = 'Produk tidak ditemukan — LongOutdoor';
    root.innerHTML =
      '<div class="pd-missing">' +
        '<div class="pd-missing-ico">' + LO.icons.search + '</div>' +
        '<h1>Produk tidak ditemukan</h1>' +
        '<p>Tautan yang kamu buka tidak cocok dengan produk mana pun. Mungkin produknya sudah tidak tersedia.</p>' +
        '<a class="btn btn-primary" href="catalog.html">Kembali ke Katalog</a>' +
      '</div>';
  }

    // Tabel spesifikasi
  function specsHtml(specs) {
    return '<table class="pd-specs"><tbody>' + Object.keys(specs).map(function (k) {
      return '<tr><th scope="row">' + LO.escapeHtml(k) + '</th><td>' + LO.escapeHtml(specs[k]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

   // Render halaman utama
  function render() {
    var p = product;
    var st = LO.stockInfo(p.stock);
    document.title = p.name + ' — LongOutdoor';

    var crumb = document.getElementById('pd-breadcrumb');
    if (crumb) {
      crumb.innerHTML =
        '<li><a href="../index.html">Beranda</a></li>' +
        '<li><a href="catalog.html">Katalog</a></li>' +
        '<li><a href="catalog.html?category=' + p.category + '">' + LO.escapeHtml(LO.categoryName(p.category)) + '</a></li>' +
        '<li aria-current="page">' + LO.escapeHtml(p.name) + '</li>';
    }

    // Thumbnail galeri
    var thumbs = p.images.map(function (src, i) {
      return '<button class="pd-thumb' + (i === 0 ? ' is-active' : '') + '" type="button" data-i="' + i + '" aria-label="Foto ' + (i + 1) + '">' +
        '<img src="' + LO.url(src) + '" alt="" loading="lazy"></button>';
    }).join('');

    root.innerHTML =
      '<div class="pd-grid">' +
        '<div class="pd-gallery">' +
          '<div class="pd-main"><img id="pd-main-img" src="' + LO.url(p.images[0]) + '" alt="' + LO.escapeHtml(p.name) + '">' +
            (p.badge ? '<span class="badge pd-badge">' + LO.escapeHtml(p.badge) + '</span>' : '') +
            '<button class="pd-nav pd-nav--prev" type="button" data-dir="-1" aria-label="Foto sebelumnya">&#8249;</button>' +
            '<button class="pd-nav pd-nav--next" type="button" data-dir="1" aria-label="Foto berikutnya">&#8250;</button>' +
          '</div>' +
          '<div class="pd-thumbs" id="pd-thumbs">' + thumbs + '</div>' +
        '</div>' +

        '<div class="pd-info">' +
          '<span class="eyebrow">' + LO.escapeHtml(LO.categoryName(p.category)) + '</span>' +
          '<h1 class="pd-title">' + LO.escapeHtml(p.name) + '</h1>' +
          '<div class="pd-rate">' + LO.stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' · ' + p.reviews + ' ulasan</span>' +
            '<span class="pc-stock ' + st.cls + '">' + st.text + '</span></div>' +
          '<div class="pd-price">' + LO.formatRupiah(p.price) + '<small>/ hari</small></div>' +
          '<p class="pd-desc">' + LO.escapeHtml(p.description) + '</p>' +

          // Form sewa
          '<form class="pd-rent" id="pd-form" novalidate>' +
            '<div class="pd-rent-row">' +
              '<div class="field"><label for="pd-start">Tanggal mulai sewa</label>' +
                '<input class="input" id="pd-start" type="date"></div>' +
              '<div class="field"><label for="pd-end">Tanggal kembali</label>' +
                '<input class="input" id="pd-end" type="date"></div>' +
            '</div>' +
            '<p class="field-error" id="pd-date-error" role="alert"></p>' +
            '<div class="pd-rent-row pd-rent-row--qty">' +
              '<div class="field"><label for="pd-qty">Jumlah</label>' +
                '<div class="pd-qty">' +
                  '<button type="button" id="pd-minus" aria-label="Kurangi jumlah">' + LO.icons.minus + '</button>' +
                  '<input id="pd-qty" type="number" min="1" max="' + p.stock + '" value="1" inputmode="numeric" aria-label="Jumlah unit">' +
                  '<button type="button" id="pd-plus" aria-label="Tambah jumlah">' + LO.icons.plus + '</button>' +
                '</div></div>' +

                // Estimasi harga langsung
              '<div class="pd-estimate" aria-live="polite">' +
                '<span class="pd-estimate-label" id="pd-estimate-days"></span>' +
                '<strong id="pd-estimate-total"></strong>' +
              '</div>' +
            '</div>' +
            '<button class="btn btn-primary btn-block pd-add" id="pd-add" type="submit"' + (p.stock <= 0 ? ' disabled' : '') + '>' +
              LO.icons.cart + ' Tambah ke Keranjang</button>' +
            '<a class="pd-go-cart" id="pd-go-cart" href="cart.html" hidden>Lihat keranjang ' + LO.icons.arrow + '</a>' +
          '</form>' +

          '<ul class="pd-perks">' +
            '<li>' + LO.icons.shield + '<span>Barang dicek &amp; dibersihkan</span></li>' +
            '<li>' + LO.icons.truck + '<span>Ambil atau antar</span></li>' +
            '<li>' + LO.icons.support + '<span>Bantuan pemilihan</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +

    // Spesifikasi & deskripsi lengkap
      '<div class="pd-tabs">' +
        '<h2>Spesifikasi</h2>' + specsHtml(p.specs) +
      '</div>';
  }

// Galeri: thumbnail, tombol panah, keyboard
  var galleryIndex = 0;
  function showImage(i) {
    var n = product.images.length;
    galleryIndex = (i + n) % n;
    var main = document.getElementById('pd-main-img');
    main.classList.add('is-swap');
    setTimeout(function () {
      main.src = LO.url(product.images[galleryIndex]);
      main.classList.remove('is-swap');
    }, 120);
    LO.qsa('.pd-thumb').forEach(function (t, k) { t.classList.toggle('is-active', k === galleryIndex); });
  }
  function bindGallery() {
    document.getElementById('pd-thumbs').addEventListener('click', function (e) {
      var b = e.target.closest('.pd-thumb');
      if (b) showImage(parseInt(b.getAttribute('data-i'), 10));
    });
    LO.qsa('.pd-nav').forEach(function (b) {
      b.addEventListener('click', function () { showImage(galleryIndex + parseInt(b.getAttribute('data-dir'), 10)); });
    });
  }

// Validasi tanggal + estimasi
  function days() { return Math.max(1, LO.diffDays(start, end)); }
  function datesValid() {
    var err = document.getElementById('pd-date-error');
    var today = LO.todayISO();
    var msg = '';
    if (!start || !end) msg = 'Pilih tanggal mulai dan tanggal kembali.';
    else if (start < today) msg = 'Tanggal mulai tidak boleh sebelum hari ini.';
    else if (end <= start) msg = 'Tanggal kembali harus setelah tanggal mulai.';
    err.textContent = msg;
    return !msg;
  }
  function updateEstimate() {
    var ok = datesValid();
    var d = ok ? days() : 0;
    document.getElementById('pd-estimate-days').textContent = ok ? qty + ' unit × ' + d + ' hari' : 'Estimasi total';
    document.getElementById('pd-estimate-total').textContent = ok ? LO.formatRupiah(product.price * qty * d) : '—';
  }

    // Kontrol jumlah (1..stok)
  function setQty(v) {
    v = parseInt(v, 10);
    if (isNaN(v) || v < 1) v = 1;
    if (v > product.stock) {
      v = product.stock;
      LO.toast('Stok maksimal ' + product.stock + ' unit.', 'error');
    }
    qty = v;
    document.getElementById('pd-qty').value = qty;
    updateEstimate();
  }

  function bindForm() {
    var inStart = document.getElementById('pd-start');
    var inEnd = document.getElementById('pd-end');
    var today = LO.todayISO();
    start = LO.addDays(today, 1);
    end = LO.addDays(start, 2);
    inStart.min = today;
    inStart.value = start;
    inEnd.min = LO.addDays(start, 1);
    inEnd.value = end;

    inStart.addEventListener('change', function () {
      start = inStart.value;
      if (start) {
        inEnd.min = LO.addDays(start, 1);
        if (!end || end <= start) { end = LO.addDays(start, 1); inEnd.value = end; }
      }
      updateEstimate();
    });
    inEnd.addEventListener('change', function () { end = inEnd.value; updateEstimate(); });

    document.getElementById('pd-minus').addEventListener('click', function () { setQty(qty - 1); });
    document.getElementById('pd-plus').addEventListener('click', function () { setQty(qty + 1); });
    document.getElementById('pd-qty').addEventListener('change', function (e) { setQty(e.target.value); });

    // Tambah ke keranjang
    document.getElementById('pd-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!datesValid()) { LO.toast('Periksa kembali tanggal sewa.', 'error'); return; }
      var res = LO.cart.add(product.id, qty, start, end);
      if (!res.ok) { LO.toast(res.message, 'error'); return; }
      LO.toast(qty + ' × ' + product.name + ' ditambahkan ke keranjang', 'success');
      var link = document.getElementById('pd-go-cart');
      link.hidden = false;
    });
    updateEstimate();
  }

// Produk terkait
  function renderRelated() {
    var list = LO.relatedProducts(product.id, 4);
    if (!list.length) return;
    document.getElementById('pd-related-grid').innerHTML = list.map(LO.renderProductCard).join('');
    document.getElementById('pd-related').hidden = false;
    document.getElementById('pd-related-grid').addEventListener('click', function (e) {
      var btn = e.target.closest('.pc-add');
      if (!btn) return;
      var s = LO.addDays(LO.todayISO(), 1);
      var res = LO.cart.add(btn.getAttribute('data-id'), 1, s, LO.addDays(s, 2));
      if (res.ok) LO.toast('Ditambahkan ke keranjang', 'success'); else LO.toast(res.message, 'error');
    });
  }

  function init() {
    root = document.getElementById('pd-root');
    if (!root) return;
    product = LO.getProduct(getId());
    if (!product) { renderNotFound(); return; }
    render();
    bindGallery();
    bindForm();
    renderRelated();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
