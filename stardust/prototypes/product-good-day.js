/* product archetype interactions (observed on live): variant tabs + mobile select
   switch the active variant; pane thumbnails swap the active pack image. */
(function () {
  var d = document;
  var tabs = d.querySelectorAll('.pdp-tab');
  var sel = d.querySelector('.pdp-select');
  var activate = function (n) {
    tabs.forEach(function (t, k) { t.classList.toggle('is-active', k === n); t.setAttribute('aria-selected', String(k === n)); });
    if (sel && sel.selectedIndex !== n) sel.selectedIndex = n;
  };
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { activate(k); }); });
  sel && sel.addEventListener('change', function () { activate(sel.selectedIndex); });
  d.querySelectorAll('.js-ext').forEach(function (b) { b.addEventListener('click', function () { window.open(b.dataset.href, '_blank', 'noopener'); }); });
  var active = d.querySelector('.js-pdp-active');
  d.querySelectorAll('.pdp-thumb').forEach(function (b, k, all) {
    b.addEventListener('click', function () {
      all.forEach(function (x) { x.classList.toggle('is-active', x === b); });
      if (active) { active.src = b.dataset.src; active.alt = b.querySelector('img').alt; }
    });
  });
})();
