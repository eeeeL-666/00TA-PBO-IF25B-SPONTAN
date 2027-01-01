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
