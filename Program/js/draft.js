(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_contact_draft';
  var f = document.querySelector('#main form');
  if (!f) return;
  var fields = LO.qsa('input:not([type="checkbox"]), textarea, select', f).filter(function (x) { return x.name; });
  var saved = LO.storage.get(KEY, {});
  fields.forEach(function (x) { if (saved[x.name]) x.value = saved[x.name]; });
  f.addEventListener('input', function () {
    var d = {};
    fields.forEach(function (x) { d[x.name] = x.value; });
    LO.storage.set(KEY, d);
  });
  f.addEventListener('reset', function () { LO.storage.remove(KEY); });
})();
