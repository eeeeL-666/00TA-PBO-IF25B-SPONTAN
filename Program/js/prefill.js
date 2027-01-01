(function () {
  'use strict';
  var LO = window.LO;
  function fill() {
    var me = LO.auth.current(), f = document.getElementById('co-form');
    if (!me || !f) return;
    ['name', 'email', 'phone', 'address'].forEach(function (k) { if (!f.elements[k].value) f.elements[k].value = me[k] || ''; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();

(function () {
  'use strict';
  var LO = window.LO;
  var p = document.getElementById('co-login'), me = LO.auth.current();
  if (!p) return;
  p.innerHTML = me ? 'Masuk sebagai <strong>' + LO.escapeHtml(me.name) + '</strong>'
    : 'Punya akun? <a href="login.html"><strong>Masuk</strong></a> agar data terisi otomatis.';
})();
