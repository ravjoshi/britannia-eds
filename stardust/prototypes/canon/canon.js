/* Britannia replica — shared canon behaviour (header menus, search, mobile
   menu, back-to-top, carousels). No dependencies. Loaded with `defer`. */
(function () {
  'use strict';
  var d = document;

  /* ---------- search overlay (UI only — submission disabled) ---------- */
  var search = d.getElementById('hdr-search');
  d.querySelectorAll('.js-search-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = !search.classList.contains('is-open');
      search.classList.toggle('is-open', open);
      d.querySelectorAll('.js-search-toggle').forEach(function (x) { x.setAttribute('aria-expanded', String(open)); });
      if (open) { var i = search.querySelector('input'); if (i) i.focus(); }
    });
  });

  /* ---------- desktop products mega menu ---------- */
  d.querySelectorAll('.has-mega').forEach(function (li) {
    var btn = li.querySelector('.hdr-nav__link');
    var mega = li.querySelector('.hdr-mega');
    var set = function (open) { mega.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', function () { set(!mega.classList.contains('is-open')); });
    li.addEventListener('mouseenter', function () { btn.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('mouseleave', function () { set(false); });
    li.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
    var tabs = li.querySelectorAll('.hdr-mega__tab');
    tabs.forEach(function (t) {
      var show = function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        li.querySelectorAll('.hdr-mega__grid').forEach(function (p) { p.hidden = p.dataset.panel !== t.dataset.tab; });
      };
      t.addEventListener('click', show);
      t.addEventListener('mouseenter', show);
    });
  });

  /* ---------- mobile menu ---------- */
  var toggle = d.querySelector('.js-menu-toggle');
  if (toggle) {
    var panel = d.getElementById(toggle.getAttribute('aria-controls'));
    var icon = toggle.querySelector('img');
    var closedSrc = icon.getAttribute('src');
    toggle.addEventListener('click', function () {
      var open = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      icon.setAttribute('src', open ? icon.dataset.openSrc : closedSrc);
    });
    d.querySelectorAll('.js-sub-open').forEach(function (b) {
      var sub = d.getElementById(b.getAttribute('aria-controls'));
      b.addEventListener('click', function () { sub.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); });
      sub.querySelector('.js-sub-close').addEventListener('click', function () { sub.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); });
    });
    d.querySelectorAll('.js-cat').forEach(function (b) {
      b.addEventListener('click', function () {
        var list = b.nextElementSibling; var open = !list.classList.contains('is-open');
        list.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---------- back to top ---------- */
  d.querySelectorAll('.js-back-to-top').forEach(function (b) {
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  });

  /* ---------- carousels ----------
     data-carousel="fade"  : stacked slides, opacity cross-fade (hero), optional data-autoplay=<ms>
     data-carousel="slide" : translateX track (.5s ease, as observed), arrows step one slide; data-loop wraps;
                             optional data-autoplay=<ms> (>= 2000 so the gate's timer hold keeps t=0)
     data-carousel="marquee": left in its captured state (see progress.json captureState) */
  d.querySelectorAll('[data-carousel]').forEach(function (c) {
    var kind = c.dataset.carousel;
    var prev = c.querySelector('.carousel__arrow--prev');
    var next = c.querySelector('.carousel__arrow--next');
    if (kind === 'fade') {
      var slides = c.querySelectorAll('.home-hero__slide');
      var dots = c.querySelectorAll('.carousel__dots li');
      var i = 0;
      var go = function (n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
        dots.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      };
      var ms = parseInt(c.dataset.autoplay, 10);
      var timer = ms ? setInterval(function () { go(i + 1); }, ms) : null;
      var restart = function () { if (timer) { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, ms); } };
      prev && prev.addEventListener('click', function () { go(i - 1); restart(); });
      next && next.addEventListener('click', function () { go(i + 1); restart(); });
      dots.forEach(function (dt, k) { dt.querySelector('button').addEventListener('click', function () { go(k); restart(); }); });
      return;
    }
    if (kind !== 'slide') return;
    var track = c.querySelector('.carousel__track');
    var items = track.children;
    var loop = c.dataset.loop === 'true';
    var pos = 0;
    var perView = function () {
      var w = items[0].getBoundingClientRect().width;
      return Math.max(1, Math.round(c.querySelector('.carousel__list').getBoundingClientRect().width / w));
    };
    var max = function () { return Math.max(0, items.length - Math.floor(perView())); };
    var render = function () {
      track.style.transition = 'transform .5s ease';
      track.style.transform = 'translateX(' + (-pos * items[0].getBoundingClientRect().width) + 'px)';
      if (!loop) {
        prev && prev.classList.toggle('is-disabled', pos === 0);
        next && next.classList.toggle('is-disabled', pos >= max());
      }
    };
    var step = function (dir) { pos = dir < 0 ? (pos > 0 ? pos - 1 : (loop ? max() : 0)) : (pos < max() ? pos + 1 : (loop ? 0 : max())); render(); };
    var ms = parseInt(c.dataset.autoplay, 10);
    var timer = ms ? setInterval(function () { step(1); }, ms) : null;
    var restart = function () { if (timer) { clearInterval(timer); timer = setInterval(function () { step(1); }, ms); } };
    prev && prev.addEventListener('click', function () { step(-1); restart(); });
    next && next.addEventListener('click', function () { step(1); restart(); });
  });
})();
