(function () {
  'use strict';
  var LO = window.LO;
  var me = LO.auth.current();
  if (!me) { location.replace('login.html'); return; }
  document.getElementById('ac-profile').innerHTML = '<h2>' + LO.escapeHtml(me.name) + '</h2><p>' + LO.escapeHtml(me.email) + '</p>';
  document.getElementById('ac-logout').addEventListener('click', function () { LO.auth.logout(); location.href = 'login.html'; });
})();