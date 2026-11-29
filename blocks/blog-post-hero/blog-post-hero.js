/**
 * blog-post-hero — the red blog-post hero: image (Wisebite badge over its corner) beside the
 * date, the post title (the page's <h1>) and the deck (prototype section .blog-hero).
 * Schema: stardust/eds-schema/blogs-is-cheese-gluten-free.json → sections[blog-hero]
 * (eyebrow = date, heading, body = deck; 2 images = badge (code) + hero picture).
 * Decode tier: template-slotted — authored nodes are MOVED into empty slots by role.
 *
 * Authoring (any row/cell shape; classified by content):
 *   picture — the hero image
 *   p before the heading — the date, as displayed (e.g. 26 JUN 2026)
 *   h1 — the post title
 *   p after the heading — the deck
 *   `:veg:<category>` p (optional, any cell) — the CMS veg badge over the image's corner
 * The Wisebite badge is a fixed brand asset (code, /icons/wb-logo.svg).
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;

function slot(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

/**
 * Body section style `fig-<n>` (posts mixing CMS figures and inline images, with `pimg`): the n-th
 * image paragraph of the body's default content is a CMS figure — marked `p.fig` so it keeps the
 * figure rules (blog-post-hero.css). The body CSS rides this block, so the mark is set here.
 */
function markBodyFigures() {
  document.querySelectorAll('main .section.blog-body[class*="fig-"]').forEach((section) => {
    const pics = [...section.querySelectorAll('.default-content-wrapper > p')]
      .filter((p) => p.querySelector('picture'));
    [...section.classList].forEach((c) => {
      const n = Number((c.match(/^fig-(\d+)$/) || [])[1]);
      if (n) pics[n - 1]?.classList.add('fig');
    });
  });
}

export default async function decorate(block) {
  markBodyFigures();
  if (block.querySelector(':scope > .bph-media')) return; // EW9 re-entrant

  const heading = block.querySelector('h1, h2, h3');
  // the CMS banner veg mark: an icon paragraph (`:veg:` + optional category label)
  const veg = [...block.querySelectorAll('p')]
    .filter((p) => p.querySelector('.icon-veg') || /^\s*:veg:/.test(p.textContent));
  const media = block.querySelector('picture') || block.querySelector('img');
  const texts = [...block.querySelectorAll('p, ul, ol')]
    .filter((p) => !p.closest('ul, ol') || p.matches('ul, ol'))
    .filter((p) => !veg.includes(p))
    .filter((p) => !(media && p.contains(media)) && p.textContent.trim());
  // eslint-disable-next-line no-bitwise
  const precedes = (p) => !!(heading.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_PRECEDING);
  const before = heading ? texts.filter(precedes) : [];
  const after = heading ? texts.filter((p) => !before.includes(p)) : texts;

  const badge = document.createElement('img');
  badge.className = 'bph-badge';
  badge.src = `${ICONS}/wb-logo.svg`;
  badge.alt = 'Wisebite logo';
  badge.width = 180;
  badge.height = 147;

  const mediaSlot = slot('bph-media', badge);
  if (media) {
    const img = media.querySelector('img') || media;
    img.loading = 'eager';
    img.setAttribute('fetchpriority', 'high');
    mediaSlot.append(media);
  }
  if (veg.length) mediaSlot.append(slot('bph-veg', ...veg));

  const head = slot('bph-head');
  if (before.length) head.append(slot('bph-date', ...before));
  if (heading) head.append(slot('bph-title', heading));

  const text = slot('bph-text', head);
  if (after.length) text.append(slot('bph-deck', ...after));

  block.replaceChildren(mediaSlot, text);
}
