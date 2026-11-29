/**
 * wadia-group — "The Wadia Group" black band: the group logo, the display title and the
 * description, the whole band one link to the group site (live banners.wadia-group).
 * Schema: stardust/eds-schema/about-us.json § wadia-group (heading + body; logo image).
 * Decode tier: template-slotted.
 *
 * Authoring: one row — cell 1 the logo (picture); cell 2 the <h2> title (its link = the band's
 * destination) and the description paragraph(s).
 *
 * Card-as-link (EW6): the link is read for its href and unwrapped; the band gets the live
 * full-cover overlay anchor (no text, titled with the heading).
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27160%27%20height=%27268%27/%3e';

function div(className, ...nodes) {
  const node = document.createElement('div');
  node.className = className;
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

export default function decorate(block) {
  const media = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2, h3, h4');
  const link = block.querySelector('a[href]');
  const href = link ? link.getAttribute('href') : null;
  if (link) {
    const holder = link.closest('p');
    link.replaceWith(...link.childNodes);
    if (holder && !holder.textContent.trim()) holder.remove();
  }
  const rest = [...block.querySelectorAll(':scope > div > div > *')]
    .filter((n) => n !== heading && !n.matches('picture, img') && !n.querySelector('picture, img'));

  const parts = [];
  if (href) {
    const overlay = document.createElement('a');
    overlay.className = 'wg-link-overlay';
    overlay.href = href;
    if (heading) overlay.title = heading.textContent;
    overlay.setAttribute('aria-label', heading ? heading.textContent : href);
    parts.push(overlay);
  }
  if (media) parts.push(div('wg-logo', frame(media)));
  if (heading) parts.push(div('wg-heading', heading));
  if (rest.length) parts.push(div('wg-description', ...rest));
  block.replaceChildren(...parts);
}
