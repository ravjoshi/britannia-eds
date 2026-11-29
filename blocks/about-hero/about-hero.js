/**
 * about-hero — the About page's product-pack marquee (live: banners.image-carousel on react-slick,
 * infinite, 4 per view from 768px and 2 below, one slide per 5000 ms on a linear track transform).
 * Schema: stardust/eds-schema/about-us.json § about-hero (16 × DIV.hero-slide = 4 pre-clones +
 * 6 real + 6 post-clones at 1440; the two far pre-clones are hidden below 768px).
 * Decode tier: reconstructive (repeat group) — one slide per authored picture, any count.
 *
 * Authoring: one row per slide, the pack photo (picture) in the only cell.
 *
 * Clones are presentational (EW4: stripInstrumentation); the real slides hold the authored
 * pictures. The marquee starts on the frame the gated reference holds (real slide 4 first) and
 * steps one slide every 5000 ms, wrapping through the post-clones like slick; no motion under
 * prefers-reduced-motion.
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%271000%27%20height=%271000%27/%3e';
const STEP_MS = 5000;

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/* next/image layout=intrinsic: inline-block frame sized by a transparent 1000×1000 sizer */
function frame(media) {
  const nimg = el('span', 'nimg');
  const sz = el('span', 'nimg-sz');
  const sizer = el('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER;
  sz.append(sizer);
  nimg.append(sz, media);
  return nimg;
}

function slide(media, cls = '') {
  const s = el('div', `hero-slide${cls}`);
  const inner = el('div');
  inner.append(frame(media));
  s.append(inner);
  return s;
}

function arrow(dir, label) {
  const b = el('button', `hero-arrow hero-arrow-${dir}`);
  b.type = 'button';
  b.tabIndex = -1;
  b.textContent = ` ${label}`;
  return b;
}

export default function decorate(block) {
  const media = [...block.querySelectorAll('picture')];
  if (!media.length) media.push(...block.querySelectorAll('img'));
  if (!media.length) return;
  const n = media.length;
  // the marquee slides in from off-screen: no lazy loading inside the track
  block.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });

  const slider = el('div', 'hero-slider');
  const list = el('div', 'hero-list');
  const track = el('div', 'hero-track');
  track.style.setProperty('--slides', n);

  // pre-clones: the last four real slides (the first two of them only from 768px)
  const pre = [];
  for (let k = Math.max(0, n - 4); k < n; k += 1) pre.push(k);
  pre.forEach((k, i) => {
    const far = pre.length - i > 2 ? ' is-clone-far' : '';
    const c = slide(stripInstrumentation(media[k].cloneNode(true)), ` is-clone${far}`);
    c.setAttribute('aria-hidden', 'true');
    track.append(c);
  });
  const clones = media.map((m) => stripInstrumentation(m.cloneNode(true)));
  media.forEach((m) => track.append(slide(m)));
  clones.forEach((c) => {
    const s = slide(c, ' is-clone');
    s.setAttribute('aria-hidden', 'true');
    track.append(s);
  });
  track.style.setProperty('--pre-d', Math.min(4, n));
  track.style.setProperty('--pre-m', Math.min(2, n));

  list.append(track);
  slider.append(arrow('prev', 'Previous'), list, arrow('next', 'Next'));
  block.replaceChildren(slider);

  const desk = window.matchMedia('(width >= 768px)');
  let pos = Math.min(3, n - 1);
  const paint = (anim) => {
    const pre0 = desk.matches ? Math.min(4, n) : Math.min(2, n);
    const total = pre0 + 2 * n;
    track.style.transition = anim ? `transform ${STEP_MS}ms linear` : 'none';
    track.style.transform = `translateX(${(-(pre0 + pos) * 100) / total}%)`;
  };
  paint(false);
  desk.addEventListener('change', () => paint(false));
  track.addEventListener('transitionend', () => {
    if (pos >= n) {
      pos -= n;
      paint(false);
    }
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(() => {
    if (pos >= n) {
      // a skipped transitionend (background tab): wrap before the next step
      pos -= n;
      paint(false);
      track.getBoundingClientRect();
    }
    pos += 1;
    paint(true);
  }, STEP_MS);
}
