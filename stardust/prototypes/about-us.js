/* about-us page behaviour (live: Leadership Tabs + Select, ExpandablePillar hover). No dependencies. */
(function () {
  var d = document;
  /* Leadership tabs: live switches the panel per group; only the Board of Directors panel was captured,
     so the other groups keep the captured panel (captureState in progress.json). */
  var tabs = d.querySelectorAll('.tabs-tab-nav-item');
  var sel = d.querySelector('.ld-select-wrap select');
  var activate = function (n) {
    tabs.forEach(function (t, k) {
      var on = k === n;
      t.classList.toggle('tabs-active', on); t.classList.toggle('tabs-border-red', on);
      t.setAttribute('aria-selected', String(on));
    });
    if (sel) sel.selectedIndex = n;
  };
  tabs.forEach(function (t, k) { t.addEventListener('click', function (e) { e.preventDefault(); activate(k); }); });
  if (sel) sel.addEventListener('change', function () { activate(sel.selectedIndex); });
  /* Leadership: live renders EITHER the desktop grid (>=768) OR the mobile slick slider (<768), never both;
     the 12 cards move between the grid and the slider shells, the inactive wrapper leaves the DOM. */
  var panel = d.getElementById('panel');
  var grid = panel && panel.querySelector('.ld-content-wrapper');
  var mob = panel && panel.querySelector('.ld-content-wrapper-mobile');
  if (grid && mob) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.lc-leader-card'));
    var shells = mob.querySelectorAll('.ld-slide-in');
    var mq = window.matchMedia('(max-width:767.98px)');
    var place = function () {
      if (mq.matches) {
        cards.forEach(function (c, k) { shells[k].appendChild(c); });
        if (grid.parentNode) grid.remove();
        if (!mob.parentNode) panel.appendChild(mob);
      } else {
        cards.forEach(function (c) { grid.appendChild(c); });
        if (mob.parentNode) mob.remove();
        if (!grid.parentNode) panel.insertBefore(grid, panel.firstChild);
      }
    };
    place();
    mq.addEventListener('change', place);
  }
  /* Hero: react-slick infinite marquee — observed on live as a 5000 ms linear slick-track transform per slide,
     continuous. Starts from the held frame (real slide 4) and wraps through the post-clones like slick. */
  d.querySelectorAll('.hero-slider[data-marquee]').forEach(function (c) {
    var track = c.querySelector('.hero-track');
    var mq = window.matchMedia('(min-width:768px)');
    var real = 6, pos = 3;
    var geo = function () { return mq.matches ? { n: 16, pre: 4 } : { n: 14, pre: 2 }; };
    var paint = function (anim) {
      var g = geo();
      track.style.transition = anim ? 'transform 5000ms linear' : 'none';
      track.style.transform = 'translateX(' + (-(g.pre + pos) * 100 / g.n) + '%)';
    };
    track.addEventListener('transitionend', function () { if (pos >= real) { pos -= real; paint(false); } });
    mq.addEventListener('change', function () { paint(false); });
    setInterval(function () { pos += 1; paint(true); }, 5000);
  });
  /* ExpandablePillar: hovering an item marks the row hovered and the item active (widths 60% / 140% at lg) */
  d.querySelectorAll('.xp-expandable-pillar').forEach(function (row) {
    var items = row.querySelectorAll('.xp-pillars-item');
    items.forEach(function (it) {
      it.addEventListener('mouseenter', function () {
        row.classList.add('xp-hovered');
        items.forEach(function (x) { x.classList.toggle('xp-active', x === it); });
      });
    });
    row.addEventListener('mouseleave', function () {
      row.classList.remove('xp-hovered');
      items.forEach(function (x) { x.classList.remove('xp-active'); });
    });
  });
  /* Leadership mobile slider (canon.js data-carousel=slide moves it): keep react-slick's aria-hidden on off-view slides */
  d.querySelectorAll('.ld-slider-wrapper').forEach(function (c) {
    var list = c.querySelector('.carousel__list');
    var sync = function () {
      var r = list.getBoundingClientRect();
      c.querySelectorAll('.ld-slide').forEach(function (s) {
        var b = s.getBoundingClientRect();
        if (b.left >= r.left - 1 && b.right <= r.right + 1) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      });
    };
    c.querySelector('.carousel__track').addEventListener('transitionend', sync);
  });
})();
