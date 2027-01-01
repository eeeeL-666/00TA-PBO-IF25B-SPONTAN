(function () {
  'use strict';
  var LO = window.LO;
  var m = /[?&]id=([^&]*)/.exec(location.search);
  var id = m && decodeURIComponent(m[1]);
  if (!id || !LO.getProduct(id)) return;
  var list = LO.storage.get('longoutdoor_recent', []).filter(function (x) { return x !== id; });
  list.unshift(id);
  LO.storage.set('longoutdoor_recent', list.slice(0, 8));
})();
