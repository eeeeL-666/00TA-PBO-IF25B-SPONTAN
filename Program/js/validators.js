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

// Tampilkan / hapus pesan error pada .field
  function setState(field, msg) {
    var wrap = field.closest('.field');
    if (!wrap) return;
    var out = wrap.querySelector('.field-error');
    wrap.classList.toggle('has-error', !!msg);
    wrap.classList.toggle('is-valid', !msg && !!String(field.value || '').trim() && field.type !== 'checkbox');
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (out) out.textContent = msg || '';
  }

  function checkField(field, rules) {
    for (var i = 0; i < rules.length; i++) {
      var msg = rules[i](field.type === 'checkbox' ? field.checked : field.value, field);
      if (msg) return msg;
    }
    return '';
  }

    // Pasang validasi ke seluruh form
  function attach(form, schema, onValid) {
    function fieldOf(name) { return form.elements[name]; }

    Object.keys(schema).forEach(function (name) {
      var f = fieldOf(name);
      if (!f) return;
      f.addEventListener('blur', function () { setState(f, checkField(f, schema[name])); });
      f.addEventListener('input', function () {
        // hanya validasi ulang saat sudah pernah error, agar tidak mengganggu saat mengetik
        if (f.closest('.field') && f.closest('.field').classList.contains('has-error')) setState(f, checkField(f, schema[name]));
      });
      f.addEventListener('change', function () { setState(f, checkField(f, schema[name])); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(schema).forEach(function (name) {
        var f = fieldOf(name);
        if (!f) return;
        var msg = checkField(f, schema[name]);
        setState(f, msg);
        if (msg && !firstBad) firstBad = f;
      });
      if (firstBad) {
        firstBad.focus();
        LO.toast('Periksa kembali isian yang ditandai merah.', 'error');
        return;
      }
      onValid(form);
    });

    return {
      validateAll: function () {
        var ok = true;
        Object.keys(schema).forEach(function (name) {
          var f = fieldOf(name);
          if (f && checkField(f, schema[name])) ok = false;
        });
        return ok;
      },
      validateField: function (name) {
        var f = fieldOf(name);
        if (f) setState(f, checkField(f, schema[name]));
      },
      reset: function () {
        Object.keys(schema).forEach(function (name) {
          var f = fieldOf(name);
          if (f) setState(f, '');
          var w = f && f.closest('.field');
          if (w) w.classList.remove('is-valid');
        });
      }
    };
  }

  LO.validators = V;
  LO.formUtil = { attach: attach, setState: setState, checkField: checkField };
})();
