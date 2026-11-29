/* impact archetype behaviour (live Navigation / Hero dropdown / ExpandablePillar), rebuilt:
   - mobile sub-nav: arrow toggles the collapsed list open (live Navigation_show / Navigation_up)
   - Sustainability reports: click toggles the report list under the button (live Hero_dropdown)
   - pillars: hovering an item widens it (live ExpandablePillar_hovered / _active, >=1024 via CSS) */
(function () {
  document.querySelectorAll('.imp-nav-m__arrow').forEach(function (arrow) {
    var list = arrow.parentElement;
    function toggle() {
      var open = list.classList.toggle('is-shown');
      arrow.classList.toggle('is-up', open);
    }
    arrow.addEventListener('click', toggle);
    arrow.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  document.querySelectorAll('[data-dropdown]').forEach(function (wrap) {
    var btn = wrap.querySelector('.imp-hero__dd-btn');
    var tpl = wrap.querySelector('template');
    var menu = null;
    function toggle() {
      if (menu) { menu.remove(); menu = null; btn.setAttribute('aria-expanded', 'false'); return; }
      menu = tpl.content.firstElementChild.cloneNode(true);
      wrap.appendChild(menu);
      btn.setAttribute('aria-expanded', 'true');
    }
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  document.querySelectorAll('[data-expandable]').forEach(function (rail) {
    rail.querySelectorAll('.imp-ep__item').forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        rail.classList.add('is-hovered');
        item.classList.add('is-active');
      });
      item.addEventListener('mouseleave', function () {
        rail.classList.remove('is-hovered');
        item.classList.remove('is-active');
      });
    });
  });
})();
