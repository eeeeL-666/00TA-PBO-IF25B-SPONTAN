(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Ikon pada chip hero + ikon pada kartu Why Choose Us + bintang testimoni
  function injectIcons() {
    var c1 = document.getElementById('chip-ico-1');
    var c2 = document.getElementById('chip-ico-2');
    if (c1) c1.innerHTML = LO.icons.shield;
    if (c2) c2.innerHTML = LO.icons.tag;
    LO.qsa('[data-icon]').forEach(function (el) {
      var name = el.getAttribute('data-icon');
      if (LO.icons[name]) el.innerHTML = LO.icons[name];
    });
    // [A18]
    LO.qsa('[data-stars]').forEach(function (el) {
      var n = parseInt(el.getAttribute('data-stars'), 10) || 5;
      var html = '';
      for (var i = 1; i <= 5; i++) {
        html += '<span style="opacity:' + (i <= n ? 1 : .25) + '">' + LO.icons.star + '</span>';
      }
      el.innerHTML = html;
      el.setAttribute('aria-label', 'Rating ' + n + ' dari 5');
    });
  }