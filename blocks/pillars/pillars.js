/**
 * pillars — "Our exciting life at Britannia": the cookie illustration, eyebrow, display title,
 * description, then a 4-up grid of culture-pillar cards (1 / 2 / 4 columns; hover scale 1.04).
 * Section schema: stardust/eds-schema/index.json (section pillars).
 * Decode tier: template-slotted head + reconstructive cards.
 *
 * Authoring rows:
 *   1. head — the cookie image, the eyebrow paragraph, the <h2> title (the lowercase "i" in
 *      <em>), and the description paragraph
 *   2..N one row per pillar: cell 1 = the image; cell 2 = the <h3> title with the red
 *      suffix in <strong> ("INVI<strong>TING</strong>"); an optional link makes the card a link
 */

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

const isCardRow = (row) => !!row.querySelector('h3, h4, h5, h6') && !row.querySelector('h1, h2');

function buildPillar(row) {
  const pic = row.querySelector('picture, img');
  const heading = row.querySelector('h3, h4, h5, h6');
  const link = row.querySelector('a[href]');
  const card = document.createElement('a');
  card.className = 'pillar';
  if (heading) {
    // title attribute = the heading's own text before the red suffix (as on the source)
    const lead = [...heading.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
    card.title = (lead || heading.textContent).trim();
  }
  if (link) {
    card.href = link.getAttribute('href');
    link.replaceWith(...link.childNodes);
  }
  if (pic) card.append(div('pillar-img', pic));
  if (heading) card.append(div('pillar-body', div('pillar-title', heading)));
  return card;
}

export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const head = div('pillars-head');
  const grid = div('pillars-grid');
  rows.forEach((row, i) => {
    if (i > 0 && isCardRow(row)) {
      grid.append(buildPillar(row));
      return;
    }
    const pic = row.querySelector('picture, img');
    const heading = row.querySelector('h1, h2, h3');
    const paras = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
    if (pic) head.append(div('pillars-cookie', pic));
    const order = [...row.querySelectorAll('p, h1, h2, h3')];
    const at = heading ? order.indexOf(heading) : -1;
    const before = paras.filter((p) => order.indexOf(p) < at);
    const after = paras.filter((p) => !before.includes(p));
    if (before.length) head.append(div('pillars-eyebrow', ...before));
    if (heading) {
      // presentation refinement (EW2): the source's title runs sit in one inline span
      if (!heading.querySelector(':scope > span')) {
        const run = document.createElement('span');
        run.append(...heading.childNodes);
        heading.append(run);
      }
      head.append(div('pillars-title', heading));
    }
    if (after.length) head.append(div('pillars-desc', ...after));
  });
  block.replaceChildren(div('pillars-container', head, grid));
}
