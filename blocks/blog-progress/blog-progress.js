/**
 * blog-progress — the Wisebite sub-navigation bar and the scroll-linked reading-progress bar
 * that open every blog post (live: the subnav above .main-wrapper + the sticky progress bar).
 * Schema: stardust/eds-schema/blogs-is-cheese-gluten-free.json (the subnav and the bar sit
 * outside the prototype's <section>s; prototype .blog-subnav + .blog-progress).
 * Decode tier: template-slotted.
 *
 * Authoring (one cell):
 *   one <ul>: a link per item (About, Blogs, India Loves Snacking, …); an item with a
 *   nested <ul> of links is a dropdown (The Snack Trap, The Wisebite Program).
 *   The active item (red; the mobile switcher's label) is the one authored in bold, else the
 *   one whose href is the longest prefix of the current path.
 *
 * As on live, the items are text that navigates on click (the source uses router pushes, no
 * anchors): each authored link is read for its href and unwrapped in place (EW6 — the indexed
 * <li> keeps its text), the <li> becomes a keyboard-operable role="link".
 * The mobile bar shows the active item's label: a presentational clone (EW4).
 *
 * The progress bar is code only: scaleX = scroll progress (live: scrollY / (scrollHeight -
 * innerHeight), verified on the source), sticky under the fixed header (90px / 100px >= 1024).
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

function arrowButton(label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bp-toggle';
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

const pathOf = (href) => {
  try {
    return new URL(href, window.location.origin).pathname.replace(/\/$/, '') || '/';
  } catch (e) {
    return href;
  }
};

/** turn one authored item link into navigating text; returns the label wrapper */
function linkToText(li) {
  const a = [...li.querySelectorAll('a')].find((x) => x.closest('li') === li);
  if (!a) return null;
  const marked = !!a.closest('strong, b');
  const href = a.getAttribute('href') || '';
  const label = document.createElement('span');
  label.className = 'bp-label';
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
  scope.querySelectorAll('.bp-toggle[aria-expanded="true"]').forEach((b) => {
    if (b !== except) b.setAttribute('aria-expanded', 'false');
  });
}

function wireProgress(holder, fill) {
  const stickTop = () => (window.matchMedia('(width >= 1024px)').matches ? 100 : 90);
  let ticking = false;
  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    fill.style.transform = `scale(${p.toFixed(4)}, 1)`;
    holder.classList.toggle('is-stuck', holder.getBoundingClientRect().top <= stickTop());
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .bp-subnav')) return; // EW9 re-entrant
  const list = block.querySelector('ul');

  const nav = document.createElement('nav');
  nav.className = 'bp-subnav';
  nav.setAttribute('aria-label', 'Wisebite');
  const desk = document.createElement('div');
  desk.className = 'bp-bar bp-bar-desk';
  const mob = document.createElement('div');
  mob.className = 'bp-bar bp-bar-mob';
  nav.append(desk, mob);

  if (list) {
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
      li.style.setProperty('--bp-dd-gap', dd === 0 ? '44px' : '16px');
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
    const cur = document.createElement('div');
    cur.className = 'bp-mcur';
    if (active) {
      const copy = stripInstrumentation(active.cloneNode(true));
      copy.removeAttribute('role');
      copy.removeAttribute('tabindex');
      cur.append(copy);
    }
    const toggle = arrowButton('Blog sections');
    toggle.classList.add('bp-mob-toggle');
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
  }

  const holder = document.createElement('div');
  holder.className = 'bp-progress';
  const track = document.createElement('div');
  track.className = 'bp-track';
  const fill = document.createElement('div');
  fill.className = 'bp-fill';
  track.append(fill);
  holder.append(track);

  // leftovers: any other authored element stays visible after the bar
  const rest = [...block.querySelectorAll(':scope > div > div > *')];
  block.replaceChildren(nav, ...rest, holder);
  wireProgress(holder, fill);
}
