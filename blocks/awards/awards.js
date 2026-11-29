/**
 * awards — "Awards & Recognition": the display title, the dark Year select and a one-per-view
 * carousel of award cards (white image well, description, cup + year) for the selected year
 * (live layout.awards-section + Select + react-slick).
 * Schema: stardust/eds-schema/about-us.json § awards (heading, Year label, year options; the
 * captured 2026 card).
 * Decode tier: template-slotted head + reconstructive cards (one row per award, classified by
 * content: picture | description | year).
 *
 * Authoring rows:
 *   1. head — the <h2> title, then the select's label paragraph ("Year")
 *   2..N one row per award: cell 1 the award image (picture); cell 2 the description
 *        paragraph(s); cell 3 the year paragraph (e.g. 2026)
 *
 * Behaviour restored (captureState): the Year select (options = the authored years, in authored
 * order) filters the cards; the first year shows on load. As on live (react-slick, infinite off,
 * one per view): with one card there are no arrows; with more, round prev/next arrows step one
 * card (.5s ease) and disable at the ends.
 * @ew-exempt <option> — the select's options are derived copies of the authored year cells
 *   (the year paragraphs themselves stay editable on the cards).
 */

const CUP = `${window.hlx?.codeBasePath || ''}/blocks/awards/cup.svg`;
const CUP_SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%2724%27%20height=%2724%27/%3e';

function el(tag, className, ...nodes) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...nodes);
  return node;
}

function cupIcon() {
  const sizer = el('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = CUP_SIZER;
  const img = el('img', 'cup');
  img.alt = 'cup';
  img.src = CUP;
  img.loading = 'lazy';
  return el('span', '', el('span', 'nimg', el('span', 'nimg-sz', sizer), img));
}

const YEAR = /^\s*(19|20)\d\d\s*$/;

function card(row) {
  const cells = [...row.children];
  const media = row.querySelector('picture') || row.querySelector('img');
  const nodes = [...row.querySelectorAll(':scope > div > *')]
    .filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  let yearNode = nodes.filter((n) => YEAR.test(n.textContent)).pop();
  if (!yearNode && cells.length > 2) [yearNode] = [...cells[cells.length - 1].children];
  const desc = nodes.filter((n) => n !== yearNode);
  const year = yearNode ? yearNode.textContent.trim() : '';

  const root = el('div', 'aw-awards-card');
  const sec = el('div', 'aw-awards-card-sec');
  if (media) sec.append(el('div', 'aw-award-image', media));
  const body = el('div', 'aw-body', el('div', 'aw-award-description', ...desc));
  const yearSec = el('div', 'aw-award-year-sec', cupIcon());
  if (yearNode) yearSec.append(el('div', 'aw-year', yearNode));
  body.append(yearSec);
  root.append(sec, body);
  return { year, node: el('div', 'aw-slide', el('div', '', el('div', 'aw-slide-in', root))) };
}

function arrow(dir, label) {
  const b = el('button', `cs-slick-arrows cs-medium cs-${dir}-button`);
  b.type = 'button';
  b.setAttribute('aria-label', label);
  return b;
}

export default function decorate(block) {
  const headNodes = [];
  const cards = [];
  [...block.children].forEach((row) => {
    if (!cards.length && !row.querySelector('picture, img') && row.querySelector('h1, h2, h3')) {
      headNodes.push(...row.querySelectorAll(':scope > div > *'));
    } else if (row.textContent.trim() || row.querySelector('picture, img')) {
      cards.push(card(row));
    }
  });

  const parts = [];
  const label = el('div', 'aw-label tw-upper');
  headNodes.forEach((n) => {
    if (n.matches('h1, h2, h3, h4')) parts.push(el('div', 'aw-heading', n));
    else label.append(n);
  });

  const years = [...new Set(cards.map((c) => c.year).filter(Boolean))];
  const select = el('select', 'sel-select sel-dark');
  select.id = 'award-years';
  select.setAttribute('aria-label', label.textContent.trim() || 'Year');
  years.forEach((y, k) => {
    const opt = el('option');
    opt.id = k;
    opt.value = y;
    opt.textContent = y;
    select.append(opt);
  });
  if (years.length) parts.push(el('div', 'aw-awards-filter', label, select));

  const track = el('div', 'aw-track');
  const list = el('div', 'aw-list', track);
  const prev = arrow('prev', 'Previous Slide');
  const next = arrow('next', 'Next Slide');
  const slider = el('div', 'cs-carousel aw-slider', prev, list, next);
  const region = el('div', 'aw-region', slider);
  region.setAttribute('role', 'region');
  region.setAttribute('aria-label', 'Carousel');
  region.setAttribute('aria-live', 'polite');
  parts.push(region);

  const store = el('div', 'aw-store');
  store.hidden = true;
  cards.forEach((c) => store.append(c.node));
  parts.push(store);
  block.replaceChildren(...parts);

  let shown = [];
  let pos = 0;
  const render = (anim) => {
    const w = list.getBoundingClientRect().width;
    track.style.transition = anim ? 'transform .5s ease' : 'none';
    track.style.transform = `translateX(${-pos * w}px)`;
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= shown.length - 1);
    shown.forEach((c, k) => {
      if (k === pos) c.node.removeAttribute('aria-hidden');
      else c.node.setAttribute('aria-hidden', 'true');
    });
  };
  const show = (year) => {
    track.querySelectorAll(':scope > .aw-slide').forEach((s) => store.append(s));
    shown = cards.filter((c) => !years.length || c.year === year);
    shown.forEach((c) => track.append(c.node));
    pos = 0;
    slider.classList.toggle('has-arrows', shown.length > 1);
    render(false);
  };
  prev.addEventListener('click', () => {
    pos = Math.max(0, pos - 1);
    render(true);
  });
  next.addEventListener('click', () => {
    pos = Math.min(shown.length - 1, pos + 1);
    render(true);
  });
  select.addEventListener('change', () => show(select.value));
  window.addEventListener('resize', () => render(false));
  show(years[0]);
}
