/**
 * blog-listing-hero — the featured-blog band that opens the /blogs listing (prototype section
 * .bl-hero; live: Wisebite listing hero, red/green wave background).
 * Schema: stardust/eds-schema/blogs.json (section bl-hero). Decode tier: template-slotted.
 *
 * Authoring (one cell, flat, any order):
 *   <p> eyebrow (FEATURED BLOG) — the link-free paragraph before the heading
 *   <h1> featured blog title (the page's single <h1>)
 *   <p><a href="/blogs/…">Read More</a></p> — the featured post link (CTA)
 * The featured post is chosen by the author (CMS-selected on live).
 *
 * Code assets (identical on every Wisebite page, decorative): the Wisebite badge
 * (/icons/wb-logo.svg), the white spark next to the title (/icons/blogs-element.svg),
 * the wave background (CSS: /icons/blogs-hero-bg*.svg).
 * Any other authored element is kept after the CTA (leftovers pass).
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;

function div(className, ...kids) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...kids);
  return d;
}

function icon(name, className, alt, w, h) {
  const img = document.createElement('img');
  img.src = `${ICONS}/${name}`;
  img.alt = alt;
  img.className = className;
  if (w) img.width = w;
  if (h) img.height = h;
  return img;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): DA always wraps cell text in a <p>
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .blh-bg')) return; // EW9 re-entrant
  const nodes = collectNodes(block);
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const hIdx = heading ? nodes.indexOf(heading) : nodes.length;
  const cta = nodes.find((n) => n.tagName === 'P' && n.querySelector('a[href]'));
  const eyebrow = nodes.find((n, i) => i < hIdx && n.tagName === 'P' && n !== cta
    && !n.querySelector('picture, img'));
  const rest = nodes.filter((n) => n !== heading && n !== cta && n !== eyebrow);

  const head = div('blh-head');
  if (heading) head.append(div('blh-title', heading));
  head.append(icon('blogs-element.svg', 'blh-el', '', 51, 55));

  const wrap = div('blh-wrap', head);
  if (cta) wrap.append(div('blh-cta', cta));
  if (rest.length) wrap.append(div('blh-rest', ...rest));

  const text = div('blh-text');
  if (eyebrow) text.append(div('blh-tag', eyebrow));
  text.append(wrap);

  const badge = div('blh-badge', icon('wb-logo.svg', '', 'Wisebite logo', 180, 147));
  const bg = div('blh-bg', badge, div('blh-row', text));
  block.replaceChildren(bg);
}
