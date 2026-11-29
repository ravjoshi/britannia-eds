/**
 * joint-venture — "Joint Venture(s)": the display title over white rounded boxes, each with the
 * two partner logos, a red display title, a clamped one-line text and a red Read More pill
 * (live elements.joint-venture-cards).
 * Schema: stardust/eds-schema/about-us.json § joint-venture (heading; 2 × DIV.jv-joint-venture-box,
 * each heading + body + cta + 2 logos).
 * Decode tier: template-slotted head + reconstructive boxes (one row per venture, classified by
 * content). Any venture count.
 *
 * Authoring rows:
 *   1. head — the <h2> title
 *   2..N one row per venture: cell 1 the two logos (pictures); cell 2 the <h3> title, the text
 *        paragraph and the CTA paragraph (<strong><a>)
 */

const SIZER = (w, h) => `data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27${w}%27%20height=%27${h}%27/%3e`;
// live next/image boxes: the Britannia logo 273×97, the partner logo 211×158
const BOXES = [[273, 97], [211, 158]];

function div(className, ...nodes) {
  const node = document.createElement('div');
  if (className) node.className = className;
  node.append(...nodes);
  return node;
}

function frame(media, [w, h]) {
  const sizer = document.createElement('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER(w, h);
  const sz = document.createElement('span');
  sz.className = 'nimg-sz';
  sz.append(sizer);
  const nimg = document.createElement('span');
  nimg.className = 'nimg';
  nimg.append(sz, media);
  const outer = document.createElement('span');
  outer.append(nimg);
  return outer;
}

const isHeading = (n) => n.matches('h1, h2, h3, h4, h5, h6');
const isCta = (n) => !isHeading(n) && !!n.querySelector('a[href]');

function venture(row) {
  const logos = [...row.querySelectorAll('picture')];
  if (!logos.length) logos.push(...row.querySelectorAll('img'));
  const nodes = [...row.querySelectorAll(':scope > div > *')]
    .filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  const box = div('jv-joint-venture-box');
  if (logos.length) box.append(div('jv-logos', ...logos.map((m, k) => frame(m, BOXES[Math.min(k, 1)]))));
  const ctas = [];
  nodes.forEach((n) => {
    if (isHeading(n)) box.append(div('jv-venture-title', n));
    else if (isCta(n)) ctas.push(n);
    else box.append(div('jv-venture-text', n));
  });
  if (ctas.length) box.append(div('jv-read-more', ...ctas));
  return box;
}

export default function decorate(block) {
  const parts = [];
  const boxes = div('jv-row');
  [...block.children].forEach((row) => {
    if (!boxes.children.length && !row.querySelector('picture, img') && row.querySelector('h1, h2') && !row.querySelector('h3')) {
      row.querySelectorAll(':scope > div > *').forEach((n) => parts.push(isHeading(n) ? div('jv-heading', n) : n));
    } else if (row.textContent.trim() || row.querySelector('picture, img')) {
      boxes.append(venture(row));
    }
  });
  parts.push(boxes);
  block.replaceChildren(...parts);
}
