/* [J44] */
(function () {
  'use strict';
  var LO = window.LO;
  var dlg = document.createElement('dialog');
  if (!dlg.showModal) return;
  dlg.className = 'qv';
  document.body.appendChild(dlg);
  document.getElementById('cg-grid').addEventListener('click', function (e) {
    var media = e.target.closest('.pc-media');
    if (!media || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    var p = LO.getProduct(media.closest('.pc').getAttribute('data-id'));
    dlg.innerHTML = '<form method="dialog"><button class="qv-close" aria-label="Tutup">&times;</button></form>' +
      '<img src="' + LO.url(p.images[0]) + '" alt=""><h2>' + LO.escapeHtml(p.name) + '</h2>' +
      '<p>' + LO.escapeHtml(p.short) + '</p><p><strong>' + LO.formatRupiah(p.price) + ' / hari</strong></p>' +
      '<a class="btn btn-primary btn-block" href="' + LO.productUrl(p.id) + '">Lihat detail lengkap</a>';
    dlg.showModal();
  });
})();
/* [/J44] */
