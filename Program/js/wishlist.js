/* [J23] */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_wishlist';
  function read() { return LO.storage.get(KEY, []).filter(LO.getProduct); }
  LO.wishlist = {
    items: read,
    has: function (id) { return read().indexOf(id) > -1; },
    toggle: function (id) {
      var list = read(), i = list.indexOf(id);
      if (i > -1) list.splice(i, 1); else list.push(id);
      LO.storage.set(KEY, list);
      window.dispatchEvent(new CustomEvent('lo:wishlist-updated'));
      return i === -1;
    }
  };
})();
/* [/J23] */

/* [J24] */
(function () {
  'use strict';
  var LO = window.LO;
  function paint() {
    LO.qsa('.pc[data-id]').forEach(function (card) {
      var id = card.getAttribute('data-id'), b = card.querySelector('.wl-btn');
      if (!b) {
        b = document.createElement('button');
        b.type = 'button'; b.className = 'wl-btn';
        b.setAttribute('aria-label', 'Simpan ke wishlist');
        card.appendChild(b);
      }
      var on = LO.wishlist.has(id), text = on ? '♥' : '♡';
      if (b.textContent !== text) b.textContent = text;
      b.setAttribute('aria-pressed', on);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.wl-btn');
    if (!b) return;
    var added = LO.wishlist.toggle(b.closest('.pc').getAttribute('data-id'));
    LO.toast(added ? 'Disimpan ke wishlist' : 'Dihapus dari wishlist');
  });
  window.addEventListener('lo:wishlist-updated', paint);
  new MutationObserver(paint).observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
  paint();
})();
/* [/J24] */
