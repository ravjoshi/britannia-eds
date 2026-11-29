/**
 * careers-policies — "Our Philosophy" (live Policies + ColorfulCard): centred display title over a
 * wrapping row of 288px photo cards; the card title sits on the photo (>= 640px, black fade) or
 * above the copy (< 640px); hover scale 1.04.
 * Section schema: stardust/eds-schema/careers.json § careers-policies (3 × DIV.cc-card).
 * Decode tier: template-slotted head + reconstructive cards (any count).
 *
 * Authoring rows:
 *   1. the section <h2>
 *   2..N one row per card: cell 1 the picture; cell 2 the card <h4> and its copy paragraph
 *
 * The < 640px title above the copy repeats the authored card title (presentational, EW4).
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27413%27%20height=%27849%27/%3e';

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  node.removeAttribute('data-image-index');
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

function buildCard(row) {
  const pic = row.querySelector('picture') || row.querySelector('img');
  const heading = row.querySelector('h3, h4, h5, h6');
  const copy = [...row.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  if (!copy.length) {
    // a one-paragraph cell can arrive as bare text: move the cell itself
    const cell = [...row.children].find((c) => c !== heading?.parentElement
      && !c.querySelector('picture, img, h3, h4, h5, h6') && c.textContent.trim());
    if (cell) copy.push(cell);
  }
  const head = div('cc-card-head');
  if (pic) head.append(div('cc-card-img', frame(pic)));
  const content = div('cc-card-content');
  if (heading) {
    head.append(div('cc-card-title cc-card-title-desk', heading));
    content.append(div('cc-card-title cc-card-title-mob', stripInstrumentation(heading.cloneNode(true))));
  }
  if (copy.length) content.append(div('cc-card-copy', ...copy));
  return div('cc-card', head, content);
}

export default function decorate(block) {
  const rows = [...block.children];
  const parts = [];
  const grid = div('careers-policies-grid');
  rows.forEach((row) => {
    const title = row.querySelector('h1, h2');
    if (title && !row.querySelector('picture, img')) {
      parts.push(div('careers-policies-title', title));
      return;
    }
    if (row.querySelector('picture, img, h3, h4, h5, h6')) grid.append(buildCard(row));
  });
  parts.push(grid);
  block.replaceChildren(...parts);
}
