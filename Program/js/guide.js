/* checklist perlengkapan */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_checklist';
  var ITEMS = ['Tenda', 'Carrier', 'Sleeping bag', 'Matras', 'Kompor dan gas', 'Alat masak', 'Headlamp', 'Jas hujan', 'P3K'];
  var done = LO.storage.get(KEY, []);
  var list = document.getElementById('gd-check');
  list.innerHTML = ITEMS.map(function (n) {
    return '<li><label><input type="checkbox" value="' + n + '"' + (done.indexOf(n) > -1 ? ' checked' : '') + '> ' + n + '</label></li>';
  }).join('');
  list.addEventListener('change', function () {
    var picked = LO.qsa('input:checked', list).map(function (i) { return i.value; });
    LO.storage.set(KEY, picked);
  });
})();

/* progres ceklis */
(function () {
  'use strict';
  var LO = window.LO;
  var list = document.getElementById('gd-check');
  function update() {
    var all = LO.qsa('input', list), n = LO.qsa('input:checked', list).length;
    document.getElementById('gd-progress').max = all.length;
    document.getElementById('gd-progress').value = n;
    document.getElementById('gd-progress-text').textContent = n + ' dari ' + all.length + ' siap';
  }
  list.addEventListener('change', update);
  update();
})();