/**
 * wisebite-banner — the opening of the Wisebite standalone pages (india-love-snacking,
 * the-snack-trap, what-is-it, wisebite): the Wisebite sub-navigation bar, the full-bleed red
 * banner photo and the white intro copy on red (prototype .wb-subnav, .ils-banner, .ils-intro).
 * Schema: stardust/eds-schema/india-love-snacking.json § wisebite-banner.
 * Decode tier: template-slotted (fixed composition); authored nodes are MOVED by role.
 *
 * Authoring (rows/cells classified by content, never by index):
 *   - a <ul> of links = the sub-navigation (a link per item; an item with a nested <ul> of
 *     links is a dropdown). The active item (red; the mobile switcher's label) is the one
 *     authored in bold, else the one whose href is the longest prefix of the current path.
 *   - a picture = the banner photo (kept at its intrinsic 5000x2800 ratio, as next/image on live).
 *   - everything else (heading, paragraphs with <sup> source links) = the intro copy;
 *     consecutive blocks are spaced by one blank line (live: <br><br>).
 *
 * Variants (siblings, stardust/eds-conversion-log.md § Template wisebite siblings):
 *   - `yellow`        (/wisebite) sage banner, black intro copy on yellow.
 *   - `panel green|yellow` (/the-snack-trap, /what-is-it) the art + copy share one coloured
 *                     panel; the art keeps its own ratio. Two pictures = desktop art then
 *                     mobile art (live swaps them at 768px).
 *   - `photo`         (/what-is-it, second block) a full-bleed photo at its own ratio (two
 *                     pictures = desktop / mobile), then the copy on red; a paragraph that is
 *                     only bold text is a statement line.
 *
 * As on live, the sub-navigation items are text that navigates on click (router pushes, no
 * anchors): each authored link is read for its href and unwrapped in place (EW6), the label
 * becomes a keyboard-operable role="link". The mobile bar shows the active item's label:
 * a presentational clone (EW4).
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;
const SIZER_SRC = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%275000%27%20height=%272800%27/%3e';

function slot(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

const pathOf = (href) => {
  try {
    return new URL(href, window.location.origin).pathname.replace(/\/$/, '') || '/';
  } catch (e) {
    return href;
  }
};

function arrowButton(label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'wb-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', label);
  const img = document.createElement('img');
  img.src = `${ICONS}/drop-down-arrow.webp`;
  img.alt = '';
  img.width = 38;
  img.height = 23;
  btn.append(img);
  return btn;
}

/** turn one authored item link into navigating text; returns the label wrapper */
function linkToText(li) {
  const a = [...li.querySelectorAll('a')].find((x) => x.closest('li') === li);
  if (!a) return null;
  const marked = !!a.closest('strong, b');
  const href = a.getAttribute('href') || '';
  const label = slot('wb-label', 'span');
  label.dataset.href = href;
  label.setAttribute('role', 'link');
  if (marked) label.dataset.active = 'true';
  label.tabIndex = 0;
  a.before(label);
  label.append(a);
  a.replaceWith(...a.childNodes);
  const go = () => {
    if (href) window.location.href = href;
  };
  label.addEventListener('click', go);
  label.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') go();
  });
  return label;
}

function closeAll(scope, except) {
  scope.querySelectorAll('.wb-toggle[aria-expanded="true"]').forEach((b) => {
    if (b !== except) b.setAttribute('aria-expanded', 'false');
  });
}

function buildSubnav(list) {
  const nav = slot('wb-subnav', 'nav');
  nav.setAttribute('aria-label', 'Wisebite');
  const desk = slot('wb-bar wb-bar-desk');
  const mob = slot('wb-bar wb-bar-mob');
  nav.append(desk, mob);

  const path = pathOf(window.location.pathname);
  let active = null;
  let activeLen = -1;
  let dd = 0;
  [...list.children].forEach((li) => {
    const label = linkToText(li);
    if (label && label.dataset.active) {
      active = label;
      activeLen = Infinity;
    } else if (label) {
      const href = pathOf(label.dataset.href);
      if ((path === href || path.startsWith(`${href}/`)) && href.length > activeLen) {
        active = label;
        activeLen = href.length;
      }
    }
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    sub.querySelectorAll(':scope > li').forEach(linkToText);
    const btn = arrowButton(`${label ? label.textContent : 'Section'} menu`);
    // live: label-to-arrow gap is 44px on the first dropdown, 16px on the second
    li.style.setProperty('--wb-dd-gap', dd === 0 ? '44px' : '16px');
    dd += 1;
    sub.before(btn);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeAll(nav, btn);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  if (active) active.setAttribute('aria-current', 'page');
  desk.append(list);

  // mobile switcher: the active item's label (presentational clone) + arrow → full list
  const cur = slot('wb-mcur');
  if (active) {
    const copy = stripInstrumentation(active.cloneNode(true));
    copy.removeAttribute('role');
    copy.removeAttribute('tabindex');
    cur.append(copy);
  }
  const toggle = arrowButton('Wisebite sections');
  toggle.classList.add('wb-mob-toggle');
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    closeAll(nav, toggle);
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  cur.append(toggle);
  mob.append(cur);
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      closeAll(nav);
      nav.classList.remove('is-open');
    }
  });
  return nav;
}

function frame() {
  const outer = slot('wb-banner-frame', 'span');
  const sizer = slot('wb-banner-sizer', 'span');
  const img = document.createElement('img');
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.src = SIZER_SRC;
  sizer.append(img);
  outer.append(sizer);
  return outer;
}

// every authored element of every cell, wrapTextNodes' media-led <p> expanded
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

export default function decorate(block) {
  if (block.querySelector(':scope > .wb-banner, :scope > .wb-intro, :scope > .wb-panel, :scope > .wb-photo')) return; // EW9 re-entrant

  const nodes = collectNodes(block);
  const natural = block.classList.contains('panel') || block.classList.contains('photo');
  let list = null;
  const banner = slot('wb-banner');
  const photo = frame();
  const intro = slot('wb-intro');
  const pics = [];

  nodes.forEach((node) => {
    const isMedia = node.matches('picture, img')
      || (node.matches('p') && node.querySelector('picture, img') && !node.textContent.trim());
    const pic = isMedia && (node.matches('p') ? node.querySelector('picture, img') : node);
    if (!list && node.matches('ul') && node.querySelector('a')) {
      list = node;
    } else if (isMedia && natural && pics.length < 2) {
      pics.push(pic);
    } else if (isMedia && !natural && !photo.querySelector('picture, img:not([aria-hidden])')) {
      photo.append(pic);
    } else {
      intro.append(node); // copy + leftovers
    }
  });

  // live: the source links open in a new tab
  intro.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  const parts = [];
  if (list) parts.push(buildSubnav(list));
  if (natural) {
    // own-ratio art: one picture always shown; two = desktop (>= 768) then mobile
    const media = pics.map((pic, i) => {
      let cls = 'wb-media';
      if (pics.length > 1) cls += i === 0 ? ' wb-media-desk' : ' wb-media-mob';
      const m = slot(cls);
      m.append(pic);
      return m;
    });
    if (block.classList.contains('panel')) {
      const panel = slot('wb-panel');
      panel.append(...media);
      if (intro.firstChild) panel.append(intro);
      parts.push(panel);
    } else {
      if (media.length) {
        const wrap = slot('wb-photo');
        wrap.append(...media);
        parts.push(wrap);
      }
      if (intro.firstChild) parts.push(intro);
    }
    block.replaceChildren(...parts);
    return;
  }
  if (photo.querySelector('picture, img:not([aria-hidden])')) {
    banner.append(photo);
    parts.push(banner);
  }
  if (intro.firstChild) parts.push(intro);
  block.replaceChildren(...parts);
}
