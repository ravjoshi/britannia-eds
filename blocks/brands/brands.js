/**
 * brands — "Our Brands": section head, category tabs (select below 768), and a sliding
 * product-card carousel (5 per view >= 1024, 4 >= 768, 2 below; .5s slide, 2 s autoplay once
 * in view, non-infinite).
 * Section schema: stardust/eds-schema/index.json (section brands).
 * Decode tier: reconstructive (repeat groups: categories → product cards).
 *
 * Authoring rows:
 *   1. head — the eyebrow paragraph and the <h2> title (one cell)
 *   then per category:
 *   - a one-cell row holding the category name as a plain paragraph ("Biscuits")
 *   - one row per product: cell 1 = the pack image, cell 2 = a link to the product page
 *     whose text is the product name (the card is the link; the name is its accessible label)
 *
 * @ew-exempt <option> category select below 768 — derived from the authored category names
 */

const AUTOPLAY_MS = 2000;

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function arrow(dir) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `brands-arrow brands-arrow-${dir}`;
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous Slide' : 'Next Slide');
  return b;
}

const isHeadingRow = (row) => !!row.querySelector('h1, h2, h3, h4, h5, h6');
const media = (row) => row.querySelector('picture, img');

function buildCard(row) {
  const pic = media(row);
  const link = row.querySelector('a[href]');
  const card = div('brand-card');
  const a = document.createElement('a');
  if (link) {
    a.href = link.getAttribute('href');
    const name = link.textContent.trim();
    if (name) a.title = name;
  }
  if (pic) a.append(div('brand-card-media', pic));
  if (link) {
    // EW6: the authored paragraph moves into the card; the inner anchor is unwrapped
    const par = link.closest('p');
    const label = div('brand-card-label', par || link);
    link.replaceWith(...link.childNodes);
    a.append(label);
  }
  card.append(a);
  return div('brands-slide', card);
}

/* live react-slick settings: infinite false, autoplay 2 s once in view, speed .5s — a
   non-infinite rail autoplays to its last position and stays there */
function slideCarousel(carousel, track, getSlides, prev, next) {
  let pos = 0;
  const list = carousel.querySelector('.brands-list');
  const width = () => {
    const first = getSlides()[0];
    return first ? first.getBoundingClientRect().width : 0;
  };
  const perView = () => {
    const listWidth = list.getBoundingClientRect().width;
    return Math.max(1, Math.round(listWidth / (width() || 1)));
  };
  const max = () => (width() ? Math.max(0, getSlides().length - perView()) : getSlides().length);
  const render = () => {
    if (pos > max()) pos = max();
    track.style.transform = `translateX(${-pos * width()}px)`;
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= max());
  };
  const go = (n) => {
    pos = Math.min(max(), Math.max(0, n));
    render();
  };
  const auto = () => {
    const m = max();
    if (m <= 0 || pos >= m) return; // react-slick canGoNext: a non-infinite rail stops at its end
    go(pos + 1);
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;
  let running = false;
  const restart = () => {
    clearInterval(timer);
    timer = running && !reduced ? setInterval(auto, AUTOPLAY_MS) : null;
  };
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      running = true;
      restart();
      io.disconnect();
    }
  });
  io.observe(carousel);
  prev.addEventListener('click', () => {
    go(pos - 1);
    restart();
  });
  next.addEventListener('click', () => {
    go(pos + 1);
    restart();
  });
  window.addEventListener('resize', render);
  return {
    reset() {
      pos = 0;
      render();
      restart();
    },
  };
}

export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const head = div('brands-head');
  const groups = [];
  let open = null;
  rows.forEach((row) => {
    if (isHeadingRow(row) && !groups.length) {
      head.append(...row.querySelectorAll(':scope > div > *'));
      return;
    }
    if (media(row) || row.querySelector('a[href]')) {
      if (!open) {
        open = { label: null, cards: [] };
        groups.push(open);
      }
      open.cards.push(buildCard(row));
      return;
    }
    const label = row.querySelector('p, h3, h4, h5, h6') || null;
    if (label || row.textContent.trim()) {
      let node = label;
      if (!node) {
        // HARNESS-ONLY fallback (EW5): bare text in the cell — wrap the existing text nodes
        node = document.createElement('p');
        node.append(...row.firstElementChild.childNodes);
      }
      open = { label: node, cards: [] };
      groups.push(open);
    }
  });

  // head: eyebrow paragraph(s) + title
  const sec = div('brands-sec-head');
  [...head.children].forEach((n) => {
    if (/^H[1-6]$/.test(n.tagName)) sec.append(div('brands-title', n));
    else sec.append(div('brands-eyebrow', n));
  });

  // filter: one tab per category (+ the select below 768)
  const filter = div('brands-filter');
  filter.setAttribute('role', 'group');
  filter.setAttribute('aria-label', 'Product categories');
  const select = document.createElement('select');
  select.className = 'brands-select';
  select.name = 'brand'; // as on live (no aria-label there); title gives the accessible name
  select.title = 'Product category';
  const tabs = [];
  groups.forEach((g, i) => {
    if (!g.label) return;
    const name = g.label.textContent.trim();
    const anchor = document.createElement('span');
    anchor.className = 'brands-anchor';
    anchor.id = name;
    const tab = div('brands-cat', g.label);
    // live: plain <button>s; the authored label cannot sit in a <button> (EW7)
    tab.setAttribute('role', 'button');
    tab.tabIndex = 0;
    tab.dataset.index = i;
    tabs.push(tab);
    filter.append(anchor, tab);
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = name;
    select.append(opt);
  });
  if (tabs.length) filter.append(select);

  // carousel
  const track = div('brands-track');
  groups.forEach((g, i) => g.cards.forEach((card) => {
    card.dataset.group = i;
    track.append(card);
  }));
  const prev = arrow('prev');
  const next = arrow('next');
  const carousel = div('brands-carousel', prev, div('brands-list', track), next);

  const content = div('brands-content', sec);
  if (tabs.length) content.append(filter);
  content.append(carousel);
  block.replaceChildren(content);

  const visible = () => [...track.children].filter((s) => !s.hidden);
  const ctl = slideCarousel(carousel, track, visible, prev, next);
  const show = (index) => {
    tabs.forEach((t) => {
      const on = Number(t.dataset.index) === index;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    select.value = String(index);
    [...track.children].forEach((s) => {
      s.hidden = tabs.length > 0 && Number(s.dataset.group) !== index;
    });
    ctl.reset();
  };
  tabs.forEach((t) => {
    const activate = () => show(Number(t.dataset.index));
    t.addEventListener('click', activate);
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
  select.addEventListener('change', () => show(Number(select.value)));
  const fromHash = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const tab = tabs.find((t) => t.previousElementSibling?.id === id);
    return tab ? Number(tab.dataset.index) : null;
  };
  const firstIndex = tabs.length ? Number(tabs[0].dataset.index) : 0;
  show(fromHash() ?? firstIndex);
  window.addEventListener('hashchange', () => {
    const i = fromHash();
    if (i !== null) show(i);
  });
}
