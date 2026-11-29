// contact: tab switcher (tabs >=768, select <768) swapping the single #panel as the live Contact module does,
// business-inquiry category picker, and the regulated-pii forms with submission DISABLED until a secured
// backend is connected (stardust/dynamic-features.md #10/#11). Nothing is sent anywhere.
(function () {
  var panel = document.getElementById('panel');
  if (!panel) return;
  var tabs = document.querySelectorAll('.contact__tab');
  var select = document.querySelector('.contact__select');
  var initial = panel.innerHTML;

  function wire(root) {
    root.querySelectorAll('form[data-submission="disabled"]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var status = form.querySelector('.cform__status');
        if (status) status.textContent = 'Submission is not available: no backend connected.';
      });
    });
    root.querySelectorAll('[data-file-trigger]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = btn.parentNode.querySelector('input[type=file]');
        if (input) input.click();
      });
    });
    var cats = root.querySelectorAll('[data-category]');
    cats.forEach(function (li) {
      li.addEventListener('click', function () {
        cats.forEach(function (x) { x.classList.toggle('is-active', x === li); });
      });
    });
  }

  function show(i) {
    tabs.forEach(function (t, n) {
      t.classList.toggle('is-active', n === i);
      t.setAttribute('aria-selected', String(n === i));
    });
    if (select) select.selectedIndex = i;
    if (i === 0) panel.innerHTML = initial;
    else {
      var tpl = document.getElementById('contact-panel-' + i);
      panel.innerHTML = '';
      panel.appendChild(tpl.content.cloneNode(true));
    }
    wire(panel);
  }

  tabs.forEach(function (t, n) {
    t.addEventListener('click', function (e) { e.preventDefault(); show(n); });
  });
  if (select) select.addEventListener('change', function () { show(select.selectedIndex); });
}());
