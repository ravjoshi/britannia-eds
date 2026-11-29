/**
 * campaign-banner — the campaign page's product banner (live ProductBanner_*): title,
 * subtitle, rich text and a red pill CTA beside a rounded cover photo; the copy sits
 * under the photo below 1024px (column-reverse) and left of it from 1024px.
 *
 * Schema: stardust/eds-schema/campaign-cheese-it-up.json § campaign-banner
 * (heading, heading, body, cta + 2 images: the authored photo + the generated sizer).
 * Decode tier: template-slotted (fixed composition); authored nodes are MOVED by role.
 *
 * Authoring (one row, two cells; a single flattened cell decodes the same way):
 *   cell 1: <h1> title, optional <h3> subtitle, body paragraphs / lists,
 *           CTA paragraph(s) — <strong><a> = the red pill
 *   cell 2: the banner photo (<picture>/<img>)
 *
 * @variants block class: aptos | arial (default none) — the CMS inline face the live
 *   body copy carries (Aptos, sans-serif / Arial); none = the site body face. As on the live
 *   page, the face sits on an inner span so the paragraph keeps the body-face strut (the live
 *   mixed-font line box is ~1px taller per line than either face alone).
 */

// ── Experience Workspace helpers (EW1) — no shared import ──
function slot(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

const SIZER_SRC = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%271296%27%20height=%27660%27/%3e';
const HEADINGS = 'h1, h2, h3, h4, h5, h6';

// every authored element of every cell, wrapTextNodes' media-led <p> expanded (#104)
function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].childElementCount > 1) {
      kids = [...kids[0].children];
    }
    out.push(...kids);
  });
  return out;
}

function frame() {
  const outer = document.createElement('span');
  outer.className = 'campaign-banner-frame';
  const sizer = document.createElement('span');
  sizer.className = 'campaign-banner-sizer';
  const img = document.createElement('img');
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.src = SIZER_SRC;
  sizer.append(img);
  outer.append(sizer);
  return outer;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .campaign-banner-content')) return; // EW9: already decorated

  const nodes = collectNodes(block);
  const content = slot('campaign-banner-content');
  const title = slot('campaign-banner-title');
  const subtitle = slot('campaign-banner-subtitle');
  const text = slot('campaign-banner-text');
  const cta = slot('campaign-banner-cta');
  const media = slot('campaign-banner-media');
  const photo = frame();
  media.append(photo);

  nodes.forEach((node) => {
    const isMedia = node.matches('picture, img')
      || (node.matches('p') && node.querySelector('picture, img') && !node.textContent.trim());
    if (isMedia && !photo.querySelector('picture, img:not([aria-hidden])')) {
      photo.append(node.matches('p') ? node.querySelector('picture, img') : node);
    } else if (node.matches(HEADINGS) && !title.firstChild) {
      title.append(node);
    } else if (node.matches(HEADINGS) && !subtitle.firstChild) {
      subtitle.append(node);
    } else if (node.matches('p') && node.querySelector('a') && !node.textContent.replace(node.querySelector('a').textContent, '').trim()) {
      cta.append(node); // EW3: the CTA moves as its paragraph
    } else {
      text.append(node); // body copy + leftovers (lists, extra headings, embeds)
    }
  });

  // live CTA opens off-site destinations in a new tab (target=_blank rel=noopener) and
  // carries aria-label = its title (live Cta_*; DA cannot author aria-label)
  cta.querySelectorAll('a[href]').forEach((a) => {
    if (a.title && !a.hasAttribute('aria-label')) a.setAttribute('aria-label', a.title);
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  // CMS inline face (variant): the paragraph's own nodes move into one presentational span
  if (block.classList.contains('aptos') || block.classList.contains('arial')) {
    text.querySelectorAll('p').forEach((p) => {
      if (p.querySelector(':scope > .campaign-banner-face')) return;
      const face = document.createElement('span');
      face.className = 'campaign-banner-face';
      face.append(...p.childNodes);
      p.append(face);
    });
  }

  if (title.firstChild) content.append(title);
  if (subtitle.firstChild) content.append(subtitle);
  if (text.firstChild) content.append(text);
  if (cta.firstChild) content.append(cta);
  block.replaceChildren(content);
  if (photo.querySelector('picture, img:not([aria-hidden])')) block.append(media);
}
