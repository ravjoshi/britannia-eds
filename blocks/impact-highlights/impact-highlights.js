/**
 * impact-highlights — "Key highlights" (live Highlights_highlights): display title over a 1 / 2 / 3
 * column grid of white rounded cards — illustration, display heading, four stat pairs (grey display
 * value over a bold label) and a note — hover scale 1.04, leaf decorations >= 768px.
 * Section schema: stardust/eds-schema/impact.json § impact-highlights (heading;
 * 4 × DIV.imp-hl__item, each image + heading + 4 value/label pairs + note).
 * Decode tier: template-slotted head + reconstructive cards (one row per card, by content).
 *
 * Authoring rows:
 *   1. head — the <h2> title
 *   2..N one row per card: cell 1 the illustration (picture); cell 2 the card <h2>; cell 3 the
 *        stats as paragraph pairs (value paragraph, then its label paragraph); cell 4 the note
 *        paragraph(s) (the first paragraph with bold text opens the note when cells are merged)
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%271920%27%20height=%271215%27/%3e';

function div(className, ...nodes) {
  const node = document.createElement('div');
  if (className) node.className = className;
  node.append(...nodes);
  return node;
}

function frame(media) {
  const sizer = document.createElement('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER;
  const sz = document.createElement('span');
  sz.className = 'nimg-sizer';
  sz.append(sizer);
  const nimg = document.createElement('span');
  nimg.className = 'nimg';
  nimg.append(sz, media);
  return nimg;
}

const isHeading = (n) => n.matches('h1, h2, h3, h4, h5, h6');
const hasMedia = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');

function card(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const item = div('impact-highlights-item');
  if (media) item.append(div('impact-highlights-image', frame(media)));
  const stats = [];
  const note = [];
  const cells = [...row.children];
  cells.forEach((cell, ci) => {
    [...cell.children].filter((n) => !hasMedia(n)).forEach((n) => {
      if (isHeading(n)) {
        item.append(div('impact-highlights-heading', n));
      } else if (note.length || n.querySelector('strong, b') || (cells.length > 3 && ci === cells.length - 1)) {
        note.push(n);
      } else {
        stats.push(n);
      }
    });
  });
  if (stats.length) {
    const grid = div('impact-highlights-stats');
    for (let i = 0; i < stats.length; i += 2) {
      const stat = div('impact-highlights-stat', div('impact-highlights-value', stats[i]));
      if (stats[i + 1]) stat.append(div('impact-highlights-label', stats[i + 1]));
      grid.append(stat);
    }
    item.append(grid);
  }
  if (note.length) item.append(div('impact-highlights-note', ...note));
  return item;
}

export default function decorate(block) {
  const container = div('impact-highlights-container');
  const grid = div('impact-highlights-grid');
  [...block.children].forEach((r) => {
    if (!grid.children.length && !hasMedia(r) && !r.querySelector('p, ul, ol')) {
      r.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => {
        container.append(div('impact-highlights-title', h));
      });
    } else if (r.textContent.trim() || hasMedia(r)) {
      grid.append(card(r));
    }
  });
  container.append(grid);
  block.replaceChildren(container);
}
