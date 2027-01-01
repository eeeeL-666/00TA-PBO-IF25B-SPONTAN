(function () {
  'use strict';
  var LO = window.LO;
  var me = LO.auth.current();
  if (!me) { location.replace('login.html'); return; }
  document.getElementById('ac-profile').innerHTML = '<h2>' + LO.escapeHtml(me.name) + '</h2><p>' + LO.escapeHtml(me.email) + '</p>';
  document.getElementById('ac-logout').addEventListener('click', function () { LO.auth.logout(); location.href = 'login.html'; });
})();

(function () {
  'use strict';
  var LO = window.LO;
  var f = document.getElementById('ac-edit'), me = LO.auth.current();
  if (!me) return;
  ['name', 'phone', 'address'].forEach(function (k) { f.elements[k].value = me[k] || ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    LO.auth.update({ name: f.elements.name.value.trim(), phone: f.elements.phone.value.trim(), address: f.elements.address.value.trim() });
    LO.toast('Profil disimpan', 'success');
  });
})();