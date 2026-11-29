/**
 * header — the Britannia fixed header, template-slotted from the gated canon
 * (stardust/prototypes/canon/header.html); behaviour per stardust/chrome/header-contract.json.
 *
 * Authored document /nav (default content, three sections):
 *   1. brand — the logo link(s): first = desktop logo, second (optional) = mobile logo
 *   2. links — one <ul>: a plain link per item; an item with a nested <ul> is a mega menu
 *      (item text = trigger label; each nested <li> = a category: its text = tab label,
 *      its nested <ul> = products, each <li> = optional image + product link)
 *   3. tools — one <ul>: the global link (an :icon: link) and the shop link
 *
 * Authored nodes are MOVED into the canon template (desktop bar). The mobile bar is a
 * second rendering of the same nav: its nodes are presentational clones (EW4).
 * @ew-exempt chrome — fragment document, edited as its own page (never instrumented here)
 */

import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const isDesktop = window.matchMedia('(width >= 1024px)');
const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;

/* ---------- helpers ---------- */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  node.append(...children);
  return node;
}

function icon(name, alt = '') {
  return el('img', {
    src: `${ICONS}/${name}`, alt, width: 32, height: 32,
  });
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return node;
}

const clone = (node) => {
  const copy = node.cloneNode(true);
  return copy.nodeType === 1 ? stripInstrumentation(copy) : copy;
};

/** the item's own label nodes (text / inline / <p> children), excluding nested lists */
function labelNodes(li) {
  const nodes = [];
  [...li.childNodes].forEach((n) => {
    if (n.nodeType === 1 && n.tagName === 'UL') return;
    if (n.nodeType === 1 && n.tagName === 'P') nodes.push(...n.childNodes);
    else if (n.nodeType === 1 || n.textContent.trim()) nodes.push(n);
  });
  return nodes;
}

/** read the authored nav list into a model of node references (nothing moved yet) */
function readNav(list) {
  if (!list) return [];
  return [...list.children].map((li) => {
    const sub = li.querySelector(':scope > ul');
    if (!sub) return { kind: 'link', a: li.querySelector('a') };
    return {
      kind: 'menu',
      label: labelNodes(li),
      cats: [...sub.children].map((cat) => {
        const products = cat.querySelector(':scope > ul');
        return {
          label: labelNodes(cat),
          products: products ? [...products.children].map((p) => ({
            a: p.querySelector('a'),
            pic: p.querySelector('picture') || p.querySelector('img'),
          })).filter((p) => p.a) : [],
        };
      }),
    };
  }).filter((item) => item.kind === 'menu' || item.a);
}

/* ---------- desktop bar ---------- */
function buildMega(item, idx) {
  const li = el('li', { class: 'hdr-nav-item has-mega' });
  const megaId = `hdr-mega-${idx}`;
  const btn = el('button', {
    class: 'hdr-nav-link', type: 'button', 'aria-expanded': 'false', 'aria-controls': megaId,
  });
  btn.append(...item.label);
  const tabs = el('div', { class: 'hdr-mega-tabs', role: 'tablist' });
  const panels = el('div', { class: 'hdr-mega-panels' });
  item.cats.forEach((cat, i) => {
    const tab = el('button', {
      class: 'hdr-mega-tab',
      type: 'button',
      role: 'tab',
      'aria-selected': String(i === 0),
      'data-tab': String(i),
    });
    tab.append(...cat.label);
    tabs.append(tab);
    const grid = el('div', { class: 'hdr-mega-grid', role: 'tabpanel', 'data-panel': String(i) });
    if (i) grid.hidden = true;
    cat.products.forEach(({ a, pic }) => {
      // card-as-link (EW6): the generated card takes the href, the authored anchor unwraps
      const card = el('a', { class: 'hdr-mega-product', href: a.getAttribute('href') });
      const span = el('span');
      if (pic) span.append(pic);
      span.append(...a.childNodes);
      a.remove();
      card.append(span);
      grid.append(card);
    });
    panels.append(grid);
  });
  const mega = el(
    'div',
    { class: 'hdr-mega', id: megaId },
    el('div', { class: 'hdr-mega-nav' }, tabs),
    panels,
  );
  li.append(btn, mega);

  const set = (open) => {
    mega.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => set(!mega.classList.contains('is-open')));
  li.addEventListener('mouseenter', () => btn.setAttribute('aria-expanded', 'true'));
  li.addEventListener('mouseleave', () => set(false));
  li.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      set(false);
      btn.focus();
    }
  });
  li.addEventListener('focusout', (e) => {
    if (!li.contains(e.relatedTarget)) set(false);
  });
  const tabButtons = [...tabs.children];
  tabButtons.forEach((t) => {
    const show = () => {
      tabButtons.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      panels.querySelectorAll('.hdr-mega-grid').forEach((p) => {
        p.hidden = p.dataset.panel !== t.dataset.tab;
      });
    };
    t.addEventListener('click', show);
    t.addEventListener('mouseenter', show);
  });
  return li;
}

/* ---------- mobile bar (clones) ---------- */
function buildMobileList(model, tools) {
  const list = el('ul', { class: 'hdr-m-list' });
  model.forEach((item, idx) => {
    if (item.kind === 'link') {
      const a = clone(item.a);
      a.className = 'hdr-m-link';
      list.append(el('li', {}, a));
      return;
    }
    const subId = `hdr-m-sub-${idx}`;
    const open = el('button', {
      class: 'hdr-m-link', type: 'button', 'aria-expanded': 'false', 'aria-controls': subId,
    });
    open.append(...item.label.map(clone), el('img', {
      class: 'hdr-m-chev', src: `${ICONS}/angle-right-red.svg`, alt: '',
    }));
    const back = el('li', { class: 'hdr-m-back', role: 'button', tabindex: '0' });
    back.textContent = '< Back';
    const subList = el('ul', {}, back);
    item.cats.forEach((cat) => {
      const catBtn = el('button', { class: 'hdr-m-cat', type: 'button', 'aria-expanded': 'false' });
      catBtn.append(...cat.label.map(clone), el('img', {
        class: 'hdr-m-chev', src: `${ICONS}/angle-right-red.svg`, alt: '',
      }));
      const products = el('div', { class: 'hdr-m-products' });
      cat.products.forEach(({ a, pic }) => {
        const card = el('a', { class: 'hdr-m-product', href: a.getAttribute('href') });
        card.append(el('span', {}, ...[...a.childNodes].map(clone)));
        if (pic) {
          const p = clone(pic);
          p.querySelectorAll('img').forEach((img) => { img.alt = ''; });
          if (p.tagName === 'IMG') p.alt = '';
          card.append(p);
        }
        products.append(card);
      });
      catBtn.addEventListener('click', () => {
        const isOpen = !products.classList.contains('is-open');
        products.classList.toggle('is-open', isOpen);
        catBtn.setAttribute('aria-expanded', String(isOpen));
      });
      subList.append(el('li', {}, catBtn, products));
    });
    const sub = el('div', { class: 'hdr-m-sub', id: subId }, subList);
    const close = () => {
      sub.classList.remove('is-open');
      open.setAttribute('aria-expanded', 'false');
    };
    open.addEventListener('click', () => {
      sub.classList.add('is-open');
      open.setAttribute('aria-expanded', 'true');
    });
    back.addEventListener('click', close);
    back.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') close();
    });
    list.append(el('li', {}, open, sub));
  });
  if (tools.global) list.append(el('li', { class: 'hdr-m-global' }, clone(tools.global)));
  return list;
}

function buildSearch() {
  const input = el('input', {
    type: 'search', name: 'q', placeholder: 'SEARCH', 'aria-label': 'Search',
  });
  const submit = el('button', { type: 'submit' });
  submit.textContent = 'Submit';
  const form = el('form', { role: 'search', action: '/search' }, input, submit);
  // submission disabled, as on the live site (search is a dynamics row the owner decides)
  form.addEventListener('submit', (e) => e.preventDefault());
  return el('div', { class: 'hdr-search', id: 'hdr-search' }, form);
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const [brandSec, linksSec, toolsSec] = sections;

  // 1. QUERY the authored nodes (nothing moved yet)
  const logos = brandSec ? [...brandSec.querySelectorAll('a')] : [];
  const model = readNav(linksSec && linksSec.querySelector('ul'));
  const toolLinks = toolsSec ? [...toolsSec.querySelectorAll('a')] : [];
  const tools = {
    global: toolLinks.find((a) => a.querySelector('.icon, img')),
    shop: toolLinks.find((a) => !a.querySelector('.icon, img')),
  };
  if (tools.global) {
    tools.global.querySelectorAll('img').forEach((img) => {
      if (!img.alt) img.alt = 'Global Icon';
    });
  }

  // 2. mobile clones first (they copy the authored nodes before the desktop moves them)
  const mobileList = buildMobileList(model, tools);
  const mobileShop = tools.shop ? clone(tools.shop) : null;
  const mobileLogo = logos[1] || (logos[0] ? clone(logos[0]) : null);

  // 3. desktop bar: MOVE the authored nodes into the canon template
  const bar = el('nav', { class: 'hdr-bar', 'aria-label': 'Main' });
  const logoSlot = el('div', { class: 'hdr-logo' });
  if (logos[0]) logoSlot.append(logos[0]);
  const navList = el('ul', { class: 'hdr-nav' });
  model.forEach((item, i) => {
    if (item.kind === 'link') {
      item.a.classList.add('hdr-nav-link');
      navList.append(el('li', { class: 'hdr-nav-item' }, item.a));
    } else navList.append(buildMega(item, i));
  });
  const searchToggle = () => el(
    'button',
    {
      type: 'button', class: 'js-search-toggle', 'aria-expanded': 'false', 'aria-controls': 'hdr-search',
    },
  );
  const deskSearch = searchToggle();
  deskSearch.append(icon('search-white.svg', 'Search'));
  const toolList = el('ul', { class: 'hdr-tools' }, el('li', { class: 'hdr-tools-search' }, deskSearch));
  if (tools.global) toolList.append(el('li', { class: 'hdr-tools-global' }, tools.global));
  if (tools.shop) {
    const label = el('span', { class: 'hdr-shop-text' });
    label.append(...tools.shop.childNodes);
    tools.shop.append(label, icon('linkto.svg'));
    toolList.append(el('li', {}, el('div', { class: 'hdr-shop' }, tools.shop)));
  }
  bar.append(logoSlot, navList, toolList);

  // 4. mobile bar
  const toggle = el('button', {
    class: 'hdr-m-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'hdr-m-panel',
  });
  const toggleIcon = icon('hamburger.svg', 'Britannia menu');
  toggle.append(toggleIcon);
  const panel = el('div', { class: 'hdr-m-panel', id: 'hdr-m-panel' }, mobileList);
  if (mobileShop) {
    mobileShop.className = 'hdr-m-shop';
    mobileShop.append(icon('linkto.svg', 'Shop Now'));
    panel.append(mobileShop);
  }
  const mSearch = searchToggle();
  mSearch.append(icon('search.svg', 'Search'));
  const mRow = el(
    'ul',
    { class: 'hdr-m-row' },
    el('li', {}, toggle, panel),
    el('li', { class: 'hdr-m-logo' }, ...(mobileLogo ? [mobileLogo] : [])),
    el('li', { class: 'hdr-m-search' }, mSearch),
  );
  const mobile = el('div', { class: 'hdr-m' }, mRow);

  const search = buildSearch();
  const root = el('div', { class: 'site-header' }, bar, search, mobile);

  // 5. behaviour (header contract: search overlay, mega menu, mobile drawer)
  const searchButtons = [deskSearch, mSearch];
  const setSearch = (open) => {
    search.classList.toggle('is-open', open);
    searchButtons.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) search.querySelector('input').focus();
  };
  searchButtons.forEach((b) => b.addEventListener('click', () => {
    setSearch(!search.classList.contains('is-open'));
  }));
  const setMenu = (open) => {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggleIcon.src = `${ICONS}/${open ? 'hamburger-close.svg' : 'hamburger.svg'}`;
  };
  toggle.addEventListener('click', () => setMenu(!panel.classList.contains('is-open')));
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (search.classList.contains('is-open')) setSearch(false);
    if (!isDesktop.matches && panel.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  isDesktop.addEventListener('change', () => setMenu(false));

  block.replaceChildren(root);
}
