(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  function init() {
    var grid = document.getElementById('hm-cat-grid');
    if (!grid || !LO.productsByCategory) return;
    LO.qsa('[data-cat]', grid).forEach(function (card) {
      var total = LO.productsByCategory(card.getAttribute('data-cat')).length;
      var el = card.querySelector('[data-cat-count]');
      if (el) el.textContent = total;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
