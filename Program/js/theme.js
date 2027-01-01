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