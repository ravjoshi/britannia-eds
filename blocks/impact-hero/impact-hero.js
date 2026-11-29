/**
 * impact-hero — the Impact photo hero (live Hero_hero): full-bleed photo under a 50 % black,
 * blurred scrim; centred display title, optional sub-title and the red "Sustainability reports"
 * dropdown whose report list opens under the button on click (live Hero_dropdown).
 * Variant `footer` = the closing band (live Hero_hero-footer): taller, no blur, pulled under the
 * site footer by a negative bottom margin.
 * Section schema: stardust/eds-schema/impact.json § impact-hero (heading, body, cta).
 * Decode tier: template-slotted — authored nodes are MOVED into empty role slots.
 *
 * Authoring (one cell, in order): the background picture, the <h2> title, an optional sub-title
 * paragraph, the dropdown label paragraph and a <ul> of report links (the label is the text
 * paragraph right before the list).
 * @variants class: footer (default none)
 */

const SIZER = (w, h) => `data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27${w}%27%20height=%27${h}%27/%3e`;

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function frame(media, w, h) {
  const sizer = document.createElement('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER(w, h);
  return el('span', 'nimg', el('span', 'nimg-sizer', sizer), media);
}

function arrowIcon() {
  const img = document.createElement('img');
  img.alt = '';
  img.decoding = 'async';
  img.src = `${window.hlx?.codeBasePath || ''}/blocks/impact-hero/angle-down.svg`;
  img.className = 'impact-hero-arrow';
  return frame(img, 15, 15);
}

export default function decorate(block) {
  const footer = block.classList.contains('footer');
  const pic = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2, h3');
  const list = block.querySelector('ul, ol');
  const paras = [...block.querySelectorAll(':scope > div > div > p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  let label = null;
  if (list) {
    const prev = list.previousElementSibling;
    if (prev && paras.includes(prev)) label = prev;
  }
  const subs = paras.filter((p) => p !== label);

  const parts = [];
  if (pic) {
    const img = pic.querySelector('img') || pic;
    if (!footer) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    parts.push(el('div', 'impact-hero-bg', frame(pic, 1920, 734)));
  }
  if (heading) parts.push(el('div', 'impact-hero-title', heading));
  // the live sub-title paragraph renders (empty) on the footer band too: keep the slot
  parts.push(el('div', 'impact-hero-sub', ...subs));

  if (label || list) {
    const wrap = el('div', 'impact-hero-dd-wrap');
    const btn = el('a', 'impact-hero-dd-btn');
    btn.setAttribute('role', 'button');
    btn.tabIndex = 0;
    btn.setAttribute('aria-expanded', 'false');
    if (label) btn.append(label, ' ');
    btn.append(arrowIcon());
    wrap.append(el('div', 'impact-hero-dd-head', btn));
    if (list) {
      list.querySelectorAll('a[href]').forEach((a) => {
        a.target = '_blank';
        a.rel = 'noreferrer';
      });
      wrap.append(el('div', 'impact-hero-dd', list));
    }
    const toggle = () => {
      const open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
    parts.push(wrap);
  }
  block.replaceChildren(...parts);
}
