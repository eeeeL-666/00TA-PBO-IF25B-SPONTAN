(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});

  // Aturan validasi
  var V = {
    required: function (msg) {
      return function (v) { return String(v == null ? '' : v).trim() ? '' : (msg || 'Kolom ini wajib diisi.'); };
    },
    minLen: function (n, msg) {
      return function (v) { v = String(v || '').trim(); return !v || v.length >= n ? '' : (msg || 'Minimal ' + n + ' karakter.'); };
    },
    maxLen: function (n, msg) {
      return function (v) { return String(v || '').length <= n ? '' : (msg || 'Maksimal ' + n + ' karakter.'); };
    },
    email: function (msg) {
      return function (v) {
        v = String(v || '').trim();
        return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : (msg || 'Format email tidak valid (contoh: nama@email.com).');
      };
    },
    // Nomor HP Indonesia: 08xx / +628xx / 628xx, total 10–14 digit
    phone: function (msg) {
      return function (v) {
        v = String(v || '').replace(/[\s-]/g, '');
        return !v || /^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(v) ? '' : (msg || 'Nomor telepon tidak valid (contoh: 081234567890).');
      };
    },
    name: function (msg) {
      return function (v) {
        v = String(v || '').trim();
        return !v || /^[A-Za-zÀ-ÿ' .,-]+$/.test(v) ? '' : (msg || 'Nama hanya boleh berisi huruf.');
      };
    },
    notBeforeToday: function (msg) {
      return function (v) { return !v || v >= LO.todayISO() ? '' : (msg || 'Tanggal tidak boleh sebelum hari ini.'); };
    },
    checked: function (msg) {
      return function (v, field) { return field && field.checked ? '' : (msg || 'Centang kolom ini untuk melanjutkan.'); };
    }
  };
