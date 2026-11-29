/**
 * about-whoweare — "We are a responsible global total foods company": the page's <h1> in the
 * display face over a centred description (live banners.text-container, anchor #vision).
 * Schema: stardust/eds-schema/about-us.json § about-whoweare (heading + body).
 * Decode tier: template-slotted — the authored <h1> and paragraph(s) move into the
 * prototype's slots.
 *
 * Authoring: one cell — the <h1>, then the description paragraph(s).
 */

function wrap(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3');
  const rest = [...block.querySelectorAll(':scope > div > div > *')].filter((n) => n !== heading);
  const parts = [];
  if (heading) parts.push(wrap('au-whoweare-heading', heading));
  if (rest.length) parts.push(wrap('au-whoweare-description', ...rest));
  block.id = block.id || 'vision';
  block.replaceChildren(...parts);
}
