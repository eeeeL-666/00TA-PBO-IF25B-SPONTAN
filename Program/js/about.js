(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Ikon nilai-nilai
  function init() {
    LO.qsa('[data-icon]').forEach(function (el) {
      var name = el.getAttribute('data-icon');
      if (LO.icons[name]) el.innerHTML = LO.icons[name];
    });
    reveal();
  }