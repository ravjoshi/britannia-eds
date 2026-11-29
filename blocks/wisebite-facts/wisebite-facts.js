/**
 * wisebite-facts — the Snack Trap fact tiles (/the-snack-trap, live: grid lg:grid-cols-2 of
 * four next/image art tiles, each with a title + copy laid over the art).
 * Decode tier: reconstructive (repeat group); one tile per authored row, classified by content.
 *
 * Authoring (one row per tile):
 *   cell 1: the tile art (picture)
 *   cell 2: the title paragraph, then the copy paragraph(s) (with <sup> source links)
 *
 * The copy sits where each tile's art leaves room: tiles 1-2 low, tiles 3-4 high, alternating
 * right/left, with red copy on the yellow art (1, 4) and white on the red art (2, 3) — the live
 * page's fixed four-tile composition. Source links open in a new tab, as on live.
 */

function slot(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function buildTile(row) {
  const pic = row.querySelector('picture') || row.querySelector('img');
  const texts = [...row.querySelectorAll(':scope > div > :is(p, h2, h3, h4, h5, h6, ul, ol)')]
    .filter((el) => el.textContent.trim() && !el.querySelector('picture, img'));
  if (!pic && !texts.length) return null;

  const tile = slot('wb-fact');
  if (texts.length) {
    const text = slot('wb-fact-text');
    texts.forEach((el, i) => {
      el.classList.add(i === 0 ? 'wb-fact-title' : 'wb-fact-body');
      text.append(el);
    });
    tile.append(text);
  }
  if (pic) {
    const art = slot('wb-fact-art');
    art.append(pic);
    tile.append(art);
  }
  return tile;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .wb-facts-grid')) return; // EW9 re-entrant
  const grid = slot('wb-facts-grid');
  [...block.children].forEach((row) => {
    const tile = buildTile(row);
    if (tile) grid.append(tile);
  });
  grid.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  block.replaceChildren(grid);
}
