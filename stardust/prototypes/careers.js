/* careers — Culture tabs (desktop cards) + accordion (mobile titles): one active panel, as live. */
(function () {
  'use strict';
  var root = document.querySelector('[data-tabs]');
  if (!root) return;
  var tabs = root.querySelectorAll('.cr-tab');
  var accs = root.querySelectorAll('.cr-acc');
  var panels = root.querySelectorAll('.cr-panel');
  var show = function (id) {
    tabs.forEach(function (t) { var on = t.getAttribute('aria-controls') === id; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.setAttribute('aria-expanded', String(on)); });
    accs.forEach(function (a) { a.classList.toggle('is-active', a.dataset.panel === id); });
    panels.forEach(function (p) { p.classList.toggle('is-hidden', p.id !== id); });
  };
  tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.getAttribute('aria-controls')); }); });
  accs.forEach(function (a) { a.addEventListener('click', function () { show(a.classList.contains('is-active') ? '' : a.dataset.panel); }); });
})();
