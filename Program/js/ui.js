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