/**
 * milestones — "About us" head (display title, intro, Read More pill) over the rounded strip of
 * milestone cards: photo cards (title + year over a black gradient) and the red "130+ Years /
 * Company Milestones" button card (live layout.milestone-card, anchors #our-history / #milestones).
 * Schema: stardust/eds-schema/about-us.json § milestones (heading, body, cta;
 * 3 × DIV.ms-cards-item, uniform: false — photo card | button card | photo card).
 * Decode tier: template-slotted head + reconstructive cards (one row per card, classified by
 * content: a row with a picture is a photo card, a row with a link and no picture a button card).
 *
 * Authoring rows:
 *   1. head — <h2> title, intro paragraph, CTA paragraph (<strong><a>)
 *   2..N photo card: cell 1 picture; cell 2 title paragraph, then the year paragraph
 *        button card: one cell — label paragraph, big-number paragraph, CTA paragraph
 */

const SIZER = (w, h) => `data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27${w}%27%20height=%27${h}%27/%3e`;

function div(className, ...nodes) {
  const node = document.createElement('div');
  if (className) node.className = className;
  node.append(...nodes);
  return node;
}

function frame(media, w, h) {
  const nimg = document.createElement('span');
  nimg.className = 'nimg';
  const sz = document.createElement('span');
  sz.className = 'nimg-sz';
  const sizer = document.createElement('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER(w, h);
  sz.append(sizer);
  nimg.append(sz, media);
  return nimg;
}

const isCta = (n) => n.matches('p, div') && !!n.querySelector('a[href]') && !n.querySelector('picture, img');
const kids = (row) => [...row.querySelectorAll(':scope > div > *')];

function photoCard(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const texts = kids(row).filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  const item = div('ms-cards-item ms-image-item');
  const card = div('ms-image-card');
  if (media) card.append(div('ms-item-image', frame(media, 620, 500)));
  const head = div('ms-item-heading');
  const [title, ...years] = texts;
  if (title) head.append(div('ms-item-title', title));
  if (years.length) head.append(div('ms-item-sub-title', ...years));
  card.append(head);
  item.append(card);
  return item;
}

function buttonCard(row) {
  const nodes = kids(row);
  const ctas = nodes.filter(isCta);
  const texts = nodes.filter((n) => !ctas.includes(n));
  const item = div('ms-cards-item ms-button-item');
  const card = div('ms-button-card');
  const copy = div('');
  const [label, ...big] = texts;
  if (label) copy.append(div('ms-button-item-sub-title', label));
  if (big.length) copy.append(div('ms-button-item-title', ...big));
  card.append(copy);
  if (ctas.length) card.append(div('ms-item-cta', ...ctas));
  item.append(card);
  return item;
}

export default function decorate(block) {
  const rows = [...block.children];
  const headRows = [];
  const cardRows = [];
  rows.forEach((row) => {
    if (!cardRows.length && row.querySelector('h1, h2, h3') && !row.querySelector('picture, img')) headRows.push(row);
    else cardRows.push(row);
  });

  const container = div('ms-container');
  const head = div('ms-heading');
  head.id = 'our-history';
  headRows.forEach((row) => {
    kids(row).forEach((n) => {
      if (n.matches('h1, h2, h3, h4')) head.append(div('ms-title', n));
      else if (isCta(n)) head.append(div('ms-about-more', n));
      else {
        const sub = div('ms-sub-title', n);
        if (!head.querySelector('.ms-sub-title')) sub.id = 'milestones';
        head.append(sub);
      }
    });
  });
  container.append(head);

  const strip = div('ms-cards-wrapper');
  cardRows.forEach((row) => {
    if (row.querySelector('picture, img')) strip.append(photoCard(row));
    else if (row.textContent.trim() || row.querySelector('a')) strip.append(buttonCard(row));
  });
  container.append(strip);
  block.replaceChildren(container);
}
