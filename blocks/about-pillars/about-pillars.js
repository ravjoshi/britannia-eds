/**
 * about-pillars — "Initiatives": the display title over the expandable pillar row — photo tiles
 * with a black gradient, a display title and a red Read More pill; from 1024px one rounded row
 * of full-height tiles where the hovered tile widens (live banners.pillars + ExpandablePillar).
 * Schema: stardust/eds-schema/about-us.json § about-pillars (heading; 3 × DIV.xp-pillars-item,
 * each heading + cta + image).
 * Decode tier: template-slotted head + reconstructive items (one row per pillar, classified by
 * content). Any pillar count.
 *
 * Authoring rows:
 *   1. head — the <h2> title (an optional sub-title paragraph after it)
 *   2..N one row per pillar: cell 1 the photo (picture); cell 2 the <h3> title, an optional
 *        description paragraph, and the CTA paragraph (<strong><a>)
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27413%27%20height=%27849%27/%3e';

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
  sz.className = 'nimg-sz';
  sz.append(sizer);
  const nimg = document.createElement('span');
  nimg.className = 'nimg';
  nimg.append(sz, media);
  return nimg;
}

const kids = (row) => [...row.querySelectorAll(':scope > div > *')];
const isCta = (n) => !!n.querySelector('a[href]') && !n.matches('h1, h2, h3, h4, h5, h6');

function pillar(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const nodes = kids(row).filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  const item = div('xp-pillars-item');
  if (media) item.append(div('xp-item-image', frame(media)));
  const content = div('xp-item-content');
  const ctas = [];
  const desc = [];
  nodes.forEach((n) => {
    if (n.matches('h1, h2, h3, h4, h5, h6')) content.append(div('xp-item-title', n));
    else if (isCta(n)) ctas.push(n);
    else desc.push(n);
  });
  if (desc.length) content.append(div('xp-item-description-wrapper', div('xp-item-description', ...desc)));
  item.append(content);
  if (ctas.length) item.append(div('xp-item-cta', ...ctas));
  return item;
}

export default function decorate(block) {
  const heading = div('pl-heading');
  const row = div('xp-expandable-pillar');
  [...block.children].forEach((r) => {
    if (!row.children.length && !r.querySelector('picture, img') && r.querySelector('h1, h2, h3')) {
      kids(r).forEach((n) => {
        heading.append(div(n.matches('h1, h2, h3, h4') ? 'pl-title' : 'pl-sub-title', n));
      });
    } else if (r.textContent.trim() || r.querySelector('picture, img')) {
      row.append(pillar(r));
    }
  });
  block.replaceChildren(div('pl-container', heading, row));

  // ExpandablePillar: hovered item active, row hovered (widths 60% / 140% at lg)
  const items = [...row.children];
  items.forEach((it) => {
    it.addEventListener('mouseenter', () => {
      row.classList.add('xp-hovered');
      items.forEach((x) => x.classList.toggle('xp-active', x === it));
    });
  });
  row.addEventListener('mouseleave', () => {
    row.classList.remove('xp-hovered');
    items.forEach((x) => x.classList.remove('xp-active'));
  });
}
