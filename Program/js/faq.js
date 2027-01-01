/* FAQ Scripts */
(function () {
  'use strict';
  var LO = window.LO;
  LO.faqs = [
    { cat: 'sewa', q: 'Bagaimana cara menghitung lama sewa?', a: 'Selisih tanggal kembali dan tanggal mulai, minimal 1 hari.' },
    { cat: 'sewa', q: 'Apakah bisa menyewa untuk satu hari?', a: 'Bisa. Pilih tanggal kembali sehari setelah tanggal mulai.' },
    { cat: 'bayar', q: 'Metode pembayaran apa saja?', a: 'Transfer bank, QRIS, atau bayar saat ambil (simulasi, belum ada transaksi nyata).' },
    { cat: 'bayar', q: 'Ada biaya tambahan?', a: 'Biaya layanan Rp 5.000 per pesanan.' },
    { cat: 'barang', q: 'Apakah barang dibersihkan?', a: 'Setiap barang dicek dan dibersihkan sebelum disewakan.' },
    { cat: 'barang', q: 'Bagaimana jika barang rusak?', a: 'Segera hubungi kami. Biaya perbaikan menyesuaikan tingkat kerusakan.' }
  ];
  LO.renderFaq = function (list) {
    document.getElementById('fq-list').innerHTML = list.length ? list.map(function (f) {
      return '<details><summary>' + LO.escapeHtml(f.q) + '</summary><p>' + LO.escapeHtml(f.a) + '</p></details>';
    }).join('') : '<p>Tidak ada pertanyaan yang cocok.</p>';
  };
  LO.renderFaq(LO.faqs);
})();

/* Search */
(function () {
  'use strict';
  var LO = window.LO;
  var input = document.getElementById('fq-search');
  LO.faqState = { q: '', cat: 'all' };
  LO.filterFaq = function () {
    var s = LO.faqState;
    LO.renderFaq(LO.faqs.filter(function (f) {
      return (s.cat === 'all' || f.cat === s.cat) && (f.q + ' ' + f.a).toLowerCase().indexOf(s.q) !== -1;
    }));
  };
  input.addEventListener('input', function () { LO.faqState.q = input.value.trim().toLowerCase(); LO.filterFaq(); });
})();

/* Tabs */
(function () {
  'use strict';
  var LO = window.LO;
  var box = document.getElementById('fq-tabs');
  var tabs = { all: 'Semua', sewa: 'Penyewaan', bayar: 'Pembayaran', barang: 'Barang' };
  box.innerHTML = Object.keys(tabs).map(function (k) {
    return '<button type="button" class="btn btn-outline btn-sm" data-cat="' + k + '" aria-pressed="' + (k === 'all') + '">' + tabs[k] + '</button>';
  }).join('');
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    LO.faqState.cat = b.getAttribute('data-cat');
    LO.qsa('[data-cat]', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    LO.filterFaq();
  });
})();
