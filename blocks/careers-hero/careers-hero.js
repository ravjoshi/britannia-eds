/**
 * careers-hero — the Careers page hero (live Hero_hero): full-bleed photo under a 20 % black scrim,
 * centred display title, sub-title and the red "WE'RE HIRING" pill (outbound, new tab).
 * Section schema: stardust/eds-schema/careers.json § careers-hero (heading, body, cta).
 * Decode tier: template-slotted — authored nodes are MOVED into empty role slots.
 *
 * Authoring (one cell, any order): the background picture, the <h1>, the sub-title paragraph,
 * and the CTA paragraph (<strong><a>). An external CTA opens in a new tab, as on the source.
 */

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function span(className, ...children) {
  const node = document.createElement('span');
  node.className = className;
  node.append(...children);
  return node;
}

export default function decorate(block) {
  const pic = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2');
  const ctas = [...block.querySelectorAll('a[href]')].map((a) => a.closest('p') || a);
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => !ctas.includes(p) && !p.querySelector('picture, img') && p.textContent.trim());

  const parts = [];
  if (pic) {
    const img = pic.querySelector('img') || pic;
    img.loading = 'eager';
    img.fetchPriority = 'high';
    parts.push(div('careers-hero-bg', span('nimg', pic)));
  }
  if (heading) parts.push(div('careers-hero-title', heading));
  if (paras.length) parts.push(div('careers-hero-sub', ...paras));
  if (ctas.length) {
    ctas.forEach((p) => {
      const a = p.querySelector('a') || p;
      if (/^https?:/i.test(a.getAttribute('href') || '') && !a.href.startsWith(window.location.origin)) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
    });
    parts.push(div('careers-hero-actions', ...ctas));
  }
  block.replaceChildren(...parts);
}
