/* tema tersimpan */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_theme';
  LO.theme = {
    get: function () { return LO.storage.get(KEY, 'light'); },
    apply: function (mode) { document.documentElement.setAttribute('data-theme', mode); },
    set: function (mode) { LO.storage.set(KEY, mode); LO.theme.apply(mode); }
  };
  LO.theme.apply(LO.theme.get());
})();

/* toggle theme */
(function () {
  'use strict';
  var LO = window.LO;
  var actions = document.querySelector('.nv-actions');
  if (!actions) return;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'th-toggle'; btn.id = 'th-toggle';
  function paint() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? '☀' : '☾';
    btn.setAttribute('aria-label', dark ? 'Pakai tema terang' : 'Pakai tema gelap');
  }
  btn.addEventListener('click', function () {
    LO.theme.set(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    paint();
  });
  actions.insertBefore(btn, actions.firstChild);
  paint();
})();

/* preferensi sistem */
(function () {
  'use strict';
  var LO = window.LO;
  if (!window.matchMedia || LO.storage.get('longoutdoor_theme', null)) return;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function follow() {
    if (LO.storage.get('longoutdoor_theme', null)) return;
    LO.theme.apply(mq.matches ? 'dark' : 'light');
    var b = document.getElementById('th-toggle');
    if (b) b.textContent = mq.matches ? '☀' : '☾';
  }
  if (mq.addEventListener) mq.addEventListener('change', follow);
  follow();
})();
