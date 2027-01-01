/* tombol kembali ke atas */
(function () {
  'use strict';
  var LO = window.LO;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'ui-top'; btn.textContent = '↑';
  btn.setAttribute('aria-label', 'Kembali ke atas'); btn.hidden = true;
  document.body.appendChild(btn);
  window.addEventListener('scroll', function () { btn.hidden = window.scrollY < 500; }, { passive: true });
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();

/* progress bar */
(function () {
  'use strict';
  var LO = window.LO;
  var bar = document.createElement('div');
  bar.className = 'ui-progress';
  document.body.appendChild(bar);
  function update() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + '%';
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* bar pengumuman */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_announce_closed';
  var nav = document.getElementById('site-navbar');
  if (!nav || LO.storage.get(KEY, false)) return;
  var box = document.createElement('div');
  box.className = 'ui-announce';
  box.innerHTML = '<span>Sewa minimal 1 hari. Pesan lebih awal untuk akhir pekan.</span><button type="button" aria-label="Tutup pengumuman">&times;</button>';
  box.querySelector('button').addEventListener('click', function () { LO.storage.set(KEY, true); box.remove(); });
  nav.parentNode.insertBefore(box, nav);
})();

/*tautan wishlist */
(function () {
  'use strict';
  var LO = window.LO;
  var actions = document.querySelector('.nv-actions');
  if (!actions) return;
  var wrap = document.createElement('span');
  wrap.className = 'ui-navlinks';
  wrap.innerHTML = '<a href="' + LO.url('pages/wishlist.html') + '" aria-label="Wishlist">♡<b id="ui-wish" hidden></b></a>' +
    '<a href="' + LO.url('pages/login.html') + '">Akun</a>';
  actions.insertBefore(wrap, actions.firstChild);
  function count() {
    var n = LO.storage.get('longoutdoor_wishlist', []).length;
    var b = document.getElementById('ui-wish');
    b.textContent = n; b.hidden = !n;
  }
  window.addEventListener('lo:wishlist-updated', count);
  window.addEventListener('storage', count);
  count();
})();

(function () {
  'use strict';
  var LO = window.LO;
  LO.loadStyle('css/features.css');
  if (LO.wishlist) return;
  LO.loadScript('js/wishlist.js');
})();

/* aksesbilitas, gerak minimal, dan cetak */
(function () {
  'use strict';
  var LO = window.LO;
  var a = document.createElement('a');
  a.href = '#main'; a.className = 'ui-skip'; a.textContent = 'Lewati ke konten';
  document.body.insertBefore(a, document.body.firstChild);
})();
