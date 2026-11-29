/**
 * home-hero — the home banner: a 3-slide cross-fade carousel (opacity .8s, auto-rotate 3 s,
 * prev/next arrows, dots). Section schema: stardust/eds-schema/index.json (section home-hero).
 * Decode tier: template-slotted per slide (fixed composition), slides reconstructed per row.
 *
 * Authoring rows — one row per slide, two cells:
 *   1. images: the desktop banner (1440x768) then, optionally, the mobile banner (428x822)
 *   2. text: the slide headline (<h1> on slide 1, <h2> on the others), the body paragraph
 *      (<strong> runs stay bold) and the "Know More" paragraph (plain text, no link on the source)
 *
 * Authored nodes are MOVED into the slide template (EW1); wrappers carry the classes (EW2).
 */

const AUTOPLAY_MS = 3000;

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function wrapNode(node, className) {
  return div(className, node);
}

function arrow(dir) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `home-hero-arrow home-hero-arrow-${dir}`;
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous Slide' : 'Next Slide');
  return b;
}

/** the authored elements of a cell, in order (DA keeps each text in its own <p>/<hN>) */
function cellNodes(cell) {
  if (!cell) return [];
  const kids = [...cell.children];
  if (kids.length) return kids;
  if (cell.textContent.trim()) {
    // HARNESS-ONLY fallback (EW5): bare text in a cell — wrap the existing text nodes
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [];
}

function buildSlide(row, index) {
  const pictures = [...row.querySelectorAll('picture')];
  if (!pictures.length) pictures.push(...row.querySelectorAll('img'));
  const nodes = [...row.children].flatMap((cell) => cellNodes(cell))
    .filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const paras = nodes.filter((n) => n !== heading);

  const slide = div('home-hero-slide');
  if (index === 0) slide.classList.add('is-active');
  else slide.setAttribute('aria-hidden', 'true');

  const media = div('home-hero-media');
  pictures.forEach((pic, i) => {
    const img = pic.matches('img') ? pic : pic.querySelector('img');
    if (img && index === 0) {
      img.loading = 'eager';
      if (i === 0) img.setAttribute('fetchpriority', 'high');
    }
    media.append(wrapNode(pic, i === 0 && pictures.length > 1 ? 'home-hero-desktop' : 'home-hero-mobile'));
  });
  if (pictures.length === 1) media.firstElementChild.className = 'home-hero-any';
  slide.append(media);

  const caption = div('home-hero-caption');
  if (heading) caption.append(wrapNode(heading, 'home-hero-title'));
  // body paragraph(s) first, the last short paragraph is the "Know More" control
  const cta = paras.length > 1 ? paras[paras.length - 1] : null;
  const body = paras.filter((p) => p !== cta);
  if (body.length) caption.append(div('home-hero-text', ...body));
  if (cta) {
    const ctaWrap = wrapNode(cta, 'home-hero-cta');
    // live: a div with an onClick and no captured target — mirrored as a role=button div (EW7)
    ctaWrap.setAttribute('role', 'button');
    ctaWrap.tabIndex = 0;
    caption.append(ctaWrap);
  }
  slide.append(caption);
  return slide;
}

export default function decorate(block) {
  const rows = [...block.children].filter((r) => r.querySelector('picture, img, h1, h2, h3, h4, h5, h6, p'));
  if (!rows.length) return;
  const slides = rows.map((row, i) => buildSlide(row, i));

  const track = div('home-hero-track', ...slides);
  const list = div('home-hero-list', track);
  const carousel = div('home-hero-carousel');
  const prev = arrow('prev');
  const next = arrow('next');
  const dots = document.createElement('ul');
  dots.className = 'home-hero-dots';
  slides.forEach((_, i) => {
    const li = document.createElement('li');
    if (i === 0) li.className = 'is-active';
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = String(i + 1);
    li.append(b);
    dots.append(li);
  });
  carousel.append(prev, list, next, dots);
  block.replaceChildren(carousel);
  block.setAttribute('aria-roledescription', 'carousel');
  block.setAttribute('aria-label', 'Highlights');

  if (slides.length < 2) {
    prev.hidden = true;
    next.hidden = true;
    dots.hidden = true;
    return;
  }

  let current = 0;
  const go = (n) => {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === current);
      if (k === current) s.removeAttribute('aria-hidden');
      else s.setAttribute('aria-hidden', 'true');
    });
    [...dots.children].forEach((d, k) => d.classList.toggle('is-active', k === current));
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = reduced ? null : setInterval(() => go(current + 1), AUTOPLAY_MS);
  const restart = () => {
    if (!timer) return;
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), AUTOPLAY_MS);
  };
  prev.addEventListener('click', () => {
    go(current - 1);
    restart();
  });
  next.addEventListener('click', () => {
    go(current + 1);
    restart();
  });
  [...dots.children].forEach((d, k) => d.firstElementChild.addEventListener('click', () => {
    go(k);
    restart();
  }));
}
