/**
 * impact-pillars — "4 pillars of Responsible Goodness": display title + sub-title over the
 * expandable pillar row — photo tiles with a black gradient, a display title and a red Read More
 * pill; from 1024px one rounded row of full-height tiles where the hovered tile widens
 * (live Pillars_pillars + ExpandablePillar, hovered / active).
 * Section schema: stardust/eds-schema/impact.json § impact-pillars (heading, body;
 * 4 × DIV.imp-ep__item, each heading + cta + image).
 * Decode tier: template-slotted head + reconstructive items (one row per pillar, classified by
 * content). Any pillar count.
 *
 * Authoring rows:
 *   1. head — the <h2> title and the sub-title paragraph
 *   2..N one row per pillar: cell 1 the photo (picture); cell 2 the <h3> title and the CTA
 *        paragraph (<strong><a>); any other paragraph renders under the title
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
  sz.className = 'nimg-sizer';
  sz.append(sizer);
  const nimg = document.createElement('span');
  nimg.className = 'nimg';
  nimg.append(sz, media);
  return nimg;
}

const kids = (row) => [...row.querySelectorAll(':scope > div > *')];
const isHeading = (n) => n.matches('h1, h2, h3, h4, h5, h6');
const isCta = (n) => !!(n.matches('a[href]') || n.querySelector('a[href]')) && !isHeading(n);
const hasMedia = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');

function pillar(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const item = div('impact-pillars-item');
  if (media) item.append(div('impact-pillars-image', frame(media)));
  const content = div('impact-pillars-content');
  const ctas = [];
  kids(row).filter((n) => !hasMedia(n)).forEach((n) => {
    if (isHeading(n)) content.append(div('impact-pillars-item-title', n));
    else if (isCta(n)) ctas.push(n);
    else content.append(div('impact-pillars-item-text', n));
  });
  item.append(content);
  if (ctas.length) {
    ctas.forEach((p) => {
      const a = p.matches('a') ? p : p.querySelector('a');
      if (a && !a.getAttribute('aria-label')) a.setAttribute('aria-label', a.textContent.trim());
    });
    item.append(div('impact-pillars-cta', ...ctas));
  }
  return item;
}

export default function decorate(block) {
  const heading = div('impact-pillars-heading');
  const rail = div('impact-pillars-rail');
  [...block.children].forEach((r) => {
    if (!rail.children.length && !hasMedia(r) && r.querySelector('h1, h2')) {
      kids(r).forEach((n) => {
        heading.append(div(isHeading(n) ? 'impact-pillars-title' : 'impact-pillars-sub', n));
      });
    } else if (r.textContent.trim() || hasMedia(r)) {
      rail.append(pillar(r));
    }
  });
  block.replaceChildren(div('impact-pillars-container', heading, rail));

  // ExpandablePillar: the hovered item is active and the rail is hovered (60 % / 140 % >= 1024)
  const items = [...rail.children];
  items.forEach((it) => {
    it.addEventListener('mouseenter', () => {
      rail.classList.add('is-hovered');
      items.forEach((x) => x.classList.toggle('is-active', x === it));
    });
    it.addEventListener('mouseleave', () => {
      rail.classList.remove('is-hovered');
      it.classList.remove('is-active');
    });
  });
}
