/**
 * wisebite-cards — the Wisebite "snack ride" cards (live component 41306): a green pill, the
 * shadowed photo box, a green dot and the "read more" button art per card. From 1024px a centred
 * row; below 768px a one-per-view slider (react-slick on live: infinite, .5s slide, swipe/drag —
 * its arrows sit off-screen at ±25px); 768–1023px shows no cards, as on live.
 * Schema: stardust/eds-schema/india-love-snacking.json § wisebite-cards.
 * Decode tier: reconstructive (repeat group); one card per authored row, classified by content.
 *
 * Authoring (one row per card):
 *   cell 1: the card photo (picture)
 *   cell 2: a link to the destination page; its text is the card's accessible name
 *           (live: the card is art only, no visible text)
 *
 * Card-as-link (EW6): the authored anchor is read for its href and unwrapped; its paragraph moves
 * into the card as a visually hidden label. The pill, shadow, dot and button art are code
 * (identical on every card): /icons/wb-box-shadow.webp, /icons/wb-read-more.webp.
 *
 * Variants (siblings): `tall` (mobile py 3rem, /wisebite), `bottom-gap` (desktop pb 32px,
 * /the-snack-trap), `framed` (desktop py 75px px 28px, /what-is-it). Any card count.
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;

function slot(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function art(className, file) {
  const wrap = slot(className);
  const img = document.createElement('img');
  img.src = `${ICONS}/${file}`;
  img.alt = '';
  img.loading = 'lazy';
  wrap.append(img);
  return wrap;
}

function buildCard(row) {
  const pic = row.querySelector('picture') || row.querySelector('img');
  const link = row.querySelector('a[href]');
  if (!pic && !link) return null;

  const card = slot('wb-card', link ? 'a' : 'div');
  if (link) {
    card.href = link.getAttribute('href');
    const label = slot('wb-card-label');
    const holder = link.closest('p') || link;
    link.replaceWith(...link.childNodes); // EW6: anchor unwrapped in place, its <p> keeps the text
    label.append(holder);
    card.append(label);
  }

  const frame = slot('wb-card-frame');
  const rel = slot('wb-card-rel');
  const box = slot('wb-card-box');
  if (pic) box.append(pic);
  rel.append(art('wb-card-shadow', 'wb-box-shadow.webp'), box);
  frame.append(rel);

  card.prepend(slot('wb-card-pill'), frame, slot('wb-card-dot'), art('wb-card-btn', 'wb-read-more.webp'));

  // wrappers emptied by the moves go; any other authored element stays in the card
  // (visually hidden with the label)
  row.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() && !p.children.length) p.remove();
  });
  const rest = [...row.querySelectorAll(':scope > div > *')];
  if (rest.length) {
    const more = slot('wb-card-label');
    more.append(...rest);
    card.append(more);
  }
  return card;
}

function arrow(dir) {
  const btn = slot(`wb-arrow wb-arrow-${dir}`, 'button');
  btn.type = 'button';
  btn.setAttribute('aria-label', dir === 'prev' ? 'Previous' : 'Next');
  const img = document.createElement('img');
  img.src = `${ICONS}/wb-${dir}-arrow.svg`;
  img.alt = '';
  img.width = 6;
  img.height = 10;
  btn.append(img);
  return btn;
}

function wireSlider(slider, track, count) {
  let pos = 0;
  const go = (n) => {
    pos = (n + count) % count; // live: infinite (wraps end → start)
    track.style.transform = `translateX(${-pos * 100}%)`;
    [...track.children].forEach((s, i) => s.classList.toggle('is-active', i === pos));
  };
  slider.querySelector('.wb-arrow-prev').addEventListener('click', () => go(pos - 1));
  slider.querySelector('.wb-arrow-next').addEventListener('click', () => go(pos + 1));

  // swipe / drag (react-slick swipe + draggable); a drag never follows the card link
  let startX = null;
  let moved = false;
  const mobile = window.matchMedia('(width < 768px)');
  track.addEventListener('pointerdown', (e) => {
    if (!mobile.matches) return;
    startX = e.clientX;
    moved = false;
  });
  track.addEventListener('pointermove', (e) => {
    if (startX !== null && Math.abs(e.clientX - startX) > 8) moved = true;
  });
  const end = (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(pos + (dx < 0 ? 1 : -1));
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', () => {
    startX = null;
  });
  track.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      moved = false;
    }
  }, true);
  track.addEventListener('dragstart', (e) => e.preventDefault());
  go(0);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .wb-slider')) return; // EW9 re-entrant

  const cards = [...block.children].map(buildCard).filter(Boolean);

  const slider = slot('wb-slider');
  const list = slot('wb-list');
  const track = slot('wb-track');
  cards.forEach((card) => {
    const slide = slot('wb-slide');
    slide.append(card);
    track.append(slide);
  });
  list.append(track);
  slider.append(arrow('prev'), list, arrow('next'));
  block.replaceChildren(slider);
  if (cards.length) wireSlider(slider, track, cards.length);
}
