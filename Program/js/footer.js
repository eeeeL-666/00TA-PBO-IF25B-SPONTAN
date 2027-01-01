(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

 // Markup footer
  function render() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;
    var year = new Date().getFullYear();

    var cats = (LO.categories || []).slice(0, 5).map(function (c) {
      return '<li><a href="' + LO.url('pages/catalog.html?category=' + c.id) + '">' + c.name + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<footer class="ft">' +
        '<div class="container ft-grid">' +
          '<div class="ft-brand">' +
            '<a class="ft-logo" href="' + LO.url('index.html') + '">' +
              '<img src="' + LO.url('assets/images/logo-mark.svg') + '" alt="" width="40" height="40">' +
              '<span>Long<b>Outdoor</b></span>' +
            '</a>' +
            '<p>Sewa perlengkapan hiking dan camping berkualitas, bersih, dan siap pakai. Petualanganmu, kami yang siapkan.</p>' +
            // [A20] Form newsletter
            '<form class="ft-news" id="ft-news" novalidate>' +
              '<label class="sr-only" for="ft-news-email">Email untuk newsletter</label>' +
              '<input id="ft-news-email" class="ft-news-input" type="email" placeholder="Email kamu" autocomplete="email">' +
              '<button class="ft-news-btn" type="submit">Berlangganan</button>' +
            '</form>' +
            '<p class="ft-news-msg" id="ft-news-msg" role="status"></p>' +
          '</div>' +
          '<div class="ft-col">' +
            '<h3>Jelajahi</h3>' +
            '<ul>' +
              '<li><a href="' + LO.url('index.html') + '">Beranda</a></li>' +
              '<li><a href="' + LO.url('pages/catalog.html') + '">Katalog Produk</a></li>' +
              '<li><a href="' + LO.url('pages/cart.html') + '">Keranjang</a></li>' +
              '<li><a href="' + LO.url('pages/faq.html') + '">FAQ</a></li>' +
              '<li><a href="' + LO.url('pages/about.html') + '">Tentang Kami</a></li>' +
              '<li><a href="' + LO.url('pages/guide.html') + '">Panduan Sewa</a></li>' +
              '<li><a href="' + LO.url('pages/contact.html') + '">Kontak</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="ft-col">' +
            '<h3>Kategori</h3>' +
            '<ul>' + cats + '</ul>' +
          '</div>' +
          '<div class="ft-col">' +
            '<h3>Hubungi Kami</h3>' +
            '<ul class="ft-contact">' +
              '<li>' + LO.icons.pin + '<span>Jl. Lintas Sumatra No. 12, Terbanggi Besar, Lampung</span></li>' +
              '<li>' + LO.icons.phone + '<span>+62 812-3456-7890</span></li>' +
              '<li>' + LO.icons.mail + '<span>halo@longoutdoor.id</span></li>' +
              '<li>' + LO.icons.clock + '<span>Setiap hari 08.00 – 20.00 WIB</span></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="ft-bottom"><div class="container">' +
          '<p>© ' + year + ' LongOutdoor. Proyek mahasiswa — data dan kontak hanya contoh.</p>' +
          '<p>Dibuat oleh Angga, Ajijah &amp; Gayuh</p>' +
        '</div></div>' +
      '</footer>';
  }

    // [Validasi newsletter sederhana
  function initNewsletter() {
    var form = document.getElementById('ft-news');
    var msg = document.getElementById('ft-news-msg');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('ft-news-email');
      var value = input.value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      msg.className = 'ft-news-msg ' + (ok ? 'is-ok' : 'is-bad');
      if (!ok) {
        msg.textContent = value ? 'Format email belum benar.' : 'Email wajib diisi.';
        input.focus();
        return;
      }
      LO.storage.set('longoutdoor_newsletter', value);
      msg.textContent = 'Terima kasih! ' + value + ' sudah terdaftar.';
      form.reset();
      LO.toast('Berhasil berlangganan newsletter', 'success');
    });
  }

  function init() {
    render();
    initNewsletter();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

