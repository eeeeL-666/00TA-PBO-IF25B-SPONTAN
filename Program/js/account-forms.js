(function () {
  'use strict';
  var LO = window.LO;
  var f = document.getElementById('ac-register');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = f.elements;
    var error = v.name.value.trim().length < 3 ? 'Nama minimal 3 karakter.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.value.trim()) ? 'Format email belum benar.'
      : !/^(\+62|62|0)8\d{7,12}$/.test(v.phone.value.replace(/[\s-]/g, '')) ? 'Nomor telepon tidak valid.'
      : v.password.value.length < 6 ? 'Kata sandi minimal 6 karakter.' : '';
    if (error) { LO.toast(error, 'error'); return; }
    LO.auth.register({ name: v.name.value, email: v.email.value, phone: v.phone.value, password: v.password.value }).then(function (r) {
      if (r.ok) location.href = 'profile.html'; else LO.toast(r.message, 'error');
    });
  });
})();

(function () {
  'use strict';
  var LO = window.LO;
  var f = document.getElementById('ac-login');
  if (!f) return;
  if (LO.auth.current()) { location.replace('profile.html'); return; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    LO.auth.login(f.elements.email.value, f.elements.password.value).then(function (r) {
      if (r.ok) location.href = 'profile.html'; else LO.toast(r.message, 'error');
    });
  });
})();
