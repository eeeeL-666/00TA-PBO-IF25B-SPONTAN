(function () {
  'use strict';
  var LO = window.LO;
  document.addEventListener('DOMContentLoaded', function () {
  var title = document.querySelector('.pd-title');
  if (!title || !LO.wishlist) return;
  var id = decodeURIComponent((/[?&]id=([^&]*)/.exec(location.search) || [])[1] || '');
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'btn btn-outline btn-sm pd-wish';
  function paint() { b.textContent = LO.wishlist.has(id) ? '♥ Tersimpan' : '♡ Simpan'; }
  b.addEventListener('click', function () { LO.wishlist.toggle(id); paint(); });
  title.insertAdjacentElement('afterend', b);
  paint();
  });
})();

(function () {
  'use strict';
  var LO = window.LO;
  document.addEventListener('DOMContentLoaded', function () {
  var title = document.querySelector('.pd-title');
  if (!title) return;
  var box = document.createElement('div');
  box.className = 'pd-share';
  box.innerHTML = '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(title.textContent + ' ' + location.href) + '">Bagikan ke WhatsApp</a>' +
    '<button type="button">Salin tautan</button>';
  box.querySelector('button').addEventListener('click', function () {
    var fail = function () { LO.toast('Gagal menyalin tautan.', 'error'); };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(location.href).then(function () { LO.toast('Tautan disalin', 'success'); }, fail);
  });
  document.querySelector('.pd-info').appendChild(box);
  });
})();
