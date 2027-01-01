(function () {
  'use strict';
  var LO = (window.LO = window.LO || {});
  var MAX = 500;

  function init() {
    var form = document.getElementById('ct-form');
    if (!form) return;

    LO.qsa('[data-icon]').forEach(function (el) {
      var name = el.getAttribute('data-icon');
      if (LO.icons[name]) el.innerHTML = LO.icons[name];
    });
    document.getElementById('ct-success-ico').innerHTML = LO.icons.check;

    var V = LO.validators;
    var ctl = LO.formUtil.attach(form, {
      name: [V.required('Nama wajib diisi.'), V.minLen(3, 'Nama minimal 3 karakter.'), V.name()],
      email: [V.required('Email wajib diisi.'), V.email()],
      phone: [V.phone()],
      subject: [V.required('Pilih topik pesan.')],
      message: [V.required('Pesan wajib diisi.'), V.minLen(10, 'Pesan terlalu singkat (minimal 10 karakter).'), V.maxLen(MAX, 'Pesan maksimal ' + MAX + ' karakter.')]
    }, function () {
      var box = LO.storage.get('longoutdoor_messages', []);
      box.push({
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        subject: form.elements.subject.value,
        message: form.elements.message.value.trim(),
        sentAt: new Date().toISOString()
      });
      LO.storage.set('longoutdoor_messages', box);
      document.getElementById('ct-success-text').textContent =
        'Terima kasih, ' + form.elements.name.value.trim() + '. Kami akan membalas ke ' + form.elements.email.value.trim() + ' secepatnya.';
      form.hidden = true;
      document.getElementById('ct-success').hidden = false;
      LO.toast('Pesan berhasil dikirim', 'success');
    });

    // Penghitung karakter
    var area = form.elements.message;
    var counter = document.getElementById('ct-counter');
    area.addEventListener('input', function () {
      counter.textContent = area.value.length + ' / ' + MAX;
      counter.classList.toggle('is-over', area.value.length > MAX);
    });

    document.getElementById('ct-again').addEventListener('click', function () {
      form.reset();
      ctl.reset();
      counter.textContent = '0 / ' + MAX;
      document.getElementById('ct-success').hidden = true;
      form.hidden = false;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

