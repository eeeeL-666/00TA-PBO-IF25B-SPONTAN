(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var product = null;
  var qty = 1;
  var start, end;
  var root;

  // Ambil id dari URL
  function getId() {
    var m = /[?&]id=([^&]*)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : '';
  }
