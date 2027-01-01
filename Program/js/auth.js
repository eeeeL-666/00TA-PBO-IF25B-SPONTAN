/* [G33] */
(function () {
  'use strict';
  var LO = window.LO;
  // Akun DEMO di browser. Bukan autentikasi sungguhan karena tanpa server.
  var USERS = 'longoutdoor_users', SESSION = 'longoutdoor_session';
  function hash(text) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      });
    }
    var h = 5381;
    for (var i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return Promise.resolve('x' + h.toString(16));
  }
  function users() { return LO.storage.get(USERS, []); }
  function find(email) { return users().filter(function (u) { return u.email === email; })[0]; }
  LO.auth = {
    current: function () { return find(LO.storage.get(SESSION, '')) || null; },
    register: function (data) {
      var email = data.email.trim().toLowerCase();
      if (find(email)) return Promise.resolve({ ok: false, message: 'Email sudah terdaftar.' });
      return hash(email + ':' + data.password).then(function (h) {
        var list = users();
        list.push({ email: email, name: data.name.trim(), phone: data.phone.trim(), address: '', pass: h });
        LO.storage.set(USERS, list);
        LO.storage.set(SESSION, email);
        return { ok: true };
      });
    },
    login: function (email, password) {
      email = email.trim().toLowerCase();
      var u = find(email);
      return hash(email + ':' + password).then(function (h) {
        if (!u || u.pass !== h) return { ok: false, message: 'Email atau kata sandi salah.' };
        LO.storage.set(SESSION, email);
        return { ok: true };
      });
    },
    update: function (changes) {
      var me = LO.auth.current();
      LO.storage.set(USERS, users().map(function (u) {
        if (me && u.email === me.email) { u.name = changes.name; u.phone = changes.phone; u.address = changes.address; }
        return u;
      }));
    },
    logout: function () { LO.storage.remove(SESSION); }
  };
})();
/* [/G33] */
