(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Normalisasi: huruf kecil, hilangkan spasi berlebih
  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
