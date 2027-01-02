/* [J41] */
(function () {
  'use strict';
  var LO = window.LO;
  var input = document.getElementById('cg-search');
  var box = document.createElement('ul');
  box.className = 'sg'; box.id = 'sg'; box.hidden = true;
  input.parentNode.appendChild(box);
  LO.pickSuggestion = function (text) {
    input.value = text; box.hidden = true;
    input.dispatchEvent(new Event('input')); box.hidden = true;
  };
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var list = q.length < 2 ? [] : LO.products.filter(function (p) {
      return p.name.toLowerCase().indexOf(q) > -1 && p.name.toLowerCase() !== q;
    }).slice(0, 5);
    box.innerHTML = list.map(function (p) { return '<li><button type="button">' + LO.escapeHtml(p.name) + '</button></li>'; }).join('');
    box.hidden = !list.length;
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) LO.pickSuggestion(b.textContent);
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.cg-search')) box.hidden = true; });
})();
/* [/J41] */

/* [J42] */
(function () {
  'use strict';
  var LO = window.LO;
  var input = document.getElementById('cg-search'), box = document.getElementById('sg'), index = -1;
  input.addEventListener('input', function () { index = -1; });
  input.addEventListener('keydown', function (e) {
    var items = LO.qsa('button', box);
    if (e.key === 'Escape') { box.hidden = true; return; }
    if (box.hidden || !items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      index = (index + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(function (b, i) { b.classList.toggle('is-active', i === index); });
    } else if (e.key === 'Enter' && index > -1) {
      e.preventDefault();
      LO.pickSuggestion(items[index].textContent);
    }
  });
})();
/* [/J42] */

/* [J43] */
(function () {
  'use strict';
  var LO = window.LO;
  var KEY = 'longoutdoor_searches';
  var input = document.getElementById('cg-search'), box = document.getElementById('sg');
  input.addEventListener('change', function () {
    var q = input.value.trim();
    if (q.length < 2) return;
    var list = LO.storage.get(KEY, []).filter(function (x) { return x !== q; });
    list.unshift(q);
    LO.storage.set(KEY, list.slice(0, 5));
  });
  input.addEventListener('focus', function () {
    var list = LO.storage.get(KEY, []);
    if (input.value || !list.length) return;
    box.innerHTML = list.map(function (q) { return '<li><button type="button">' + LO.escapeHtml(q) + '</button></li>'; }).join('');
    box.hidden = false;
  });
})();
/* [/J43] */
