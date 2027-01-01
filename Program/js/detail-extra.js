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
