/**
 * news-media — the /news-and-media listing: page heading, banner, the tab bar (Media coverage /
 * Blogs; dark <select name="tabfilter"> below 768px), the in-listing title search, the card grid
 * and "Load More Items.." (prototype section .nm; live NewsAndMedia + Tabs + NewsCard).
 * Schema: stardust/eds-schema/news-and-media.json (section news-media, 2 × tab + 8 × card).
 * Decode tier: reconstructive (repeat group), container shape.
 *
 * Authoring:
 *   head row: <h1> page heading | <picture> banner (both optional, any cell order)
 *   tab row: one <p> holding one link — the tab label (href /news-and-media?tab=<id>); every card
 *            row after it belongs to that tab, until the next tab row
 *   card row: <picture> (optional) | <p> date, <h3><a href>title</a></h3>, <p> summary (optional)
 *   (rows classified by content, never by index; a flattened cell is segmented on the <h3>;
 *    anything unclassified stays visible after the grid)
 *
 * Listings contract (stardust/dynamic-features.md #3, index-backed, document-first): the authored
 * rows ARE the listing, in authored order. Media-coverage cards link out to the publishers.
 * /query-index.json `/article/*` rows not authored are topped up into the tab named by their
 * `news-type` (`media-coverage`) or `tags` (e.g. `blogs`), newest first; authored cards without a
 * picture never take one (live blog cards are image-less). No index = authored rows only.
 *
 * Behaviour restored from live (replica captureState): tab switch (and ?tab=<id> deep link),
 * title search (case-insensitive "contains", live Strapi `$containsi`), 8 cards per page with
 * Load More appending the next 8 (hidden when nothing is left), "No items found." when empty.
 * Card hover scale(1.04) is CSS. Tab icons load lazily (placeholder swapped in view) as live.
 *
 * Card = <article> with a full-card overlay link + arrow link (live NewsCard); the authored title
 * anchor is unwrapped after reading its href (EW6). The <option> labels of the mobile select are
 * presentational copies of the authored tab labels (EW4: the authored label stays in the tab bar).
 * Continuation: a row holding only the path of a `/fragments/…` document, as text or as a link
 * (DA caps a document at 200 images), appends that document's news-media rows — tab rows select
 * the tab by id, card rows join it — after the first render; those cards are authored and
 * edited in their own document.
 * @ew-exempt index top-up cards — index-driven, not authored rows
 * @ew-exempt continuation link row — config: path of the next listing document
 */

const PAGE = 8;
const ICON_BASE = `${window.hlx?.codeBasePath || ''}/blocks/news-media`;
const GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const TAB_ICONS = { 'media-coverage': 'press-releases.svg', blogs: 'news.svg' };

function el(tag, className, ...kids) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  n.append(...kids);
  return n;
}

const SVG_NS = '%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27';
const sizerSvg = (w, h) => `data:image/svg+xml,${SVG_NS}%20width=%27${w}%27%20height=%27${h}%27/%3e`;

/** next/image layout=intrinsic: inline-block capped by a transparent sizer of the declared size */
function intrinsic(w, h, media) {
  const sizerImg = document.createElement('img');
  sizerImg.alt = '';
  sizerImg.setAttribute('aria-hidden', 'true');
  sizerImg.src = sizerSvg(w, h);
  return el('span', 'nimg', el('span', 'nimg-sizer', sizerImg), media);
}

function iconImg(file, alt, w, h, lazy = false) {
  const img = document.createElement('img');
  img.className = 'nimg-img';
  img.alt = alt;
  img.width = w;
  img.height = h;
  if (lazy) {
    img.src = GIF;
    img.dataset.lazySrc = `${ICON_BASE}/${file}`;
  } else {
    img.src = `${ICON_BASE}/${file}`;
  }
  return intrinsic(w, h, img);
}

const isMedia = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');
const slug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pathOf = (href) => {
  try {
    const u = new URL(href, window.location.origin);
    return /(^|\.)britannia\.co\.in$/.test(u.hostname) || u.origin === window.location.origin
      ? u.pathname.replace(/\/$/, '') : u.href;
  } catch (e) {
    return href;
  }
};
const isExternal = (href) => {
  try {
    const u = new URL(href, window.location.origin);
    return u.origin !== window.location.origin && !/(^|\.)britannia\.co\.in$/.test(u.hostname);
  } catch (e) {
    return false;
  }
};

/** the authored elements of one row, cell by cell (wrapTextNodes-folded media cells expanded) */
function rowNodes(row) {
  const out = [];
  [...row.children].forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].children.length > 1) {
      kids = [...kids[0].children];
    }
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

const isTabRow = (nodes) => nodes.length === 1 && nodes[0].tagName === 'P'
  && !isMedia(nodes[0]) && !!nodes[0].querySelector('a[href]')
  && nodes[0].textContent.trim() === nodes[0].querySelector('a[href]').textContent.trim();

/** a continuation row: the path of a /fragments/ document holding more rows of this listing,
 * authored as plain text (config, not a visitor link) or as one link to that document */
function fragmentRef(nodes) {
  const text = nodes.length === 1 && nodes[0].tagName === 'P' ? nodes[0].textContent.trim() : '';
  if (/^\/fragments\/[\w/-]+$/.test(text) && !nodes[0].querySelector('a[href]')) return text;
  if (!isTabRow(nodes)) return null;
  try {
    const u = new URL(nodes[0].querySelector('a[href]').getAttribute('href'), window.location.origin);
    return u.pathname.startsWith('/fragments/') ? u.pathname.replace(/(\.plain)?\.html$/, '') : null;
  } catch (e) {
    return null;
  }
}

/** the block rows of a continuation document (delivered .plain.html, not decorated) */
async function fragmentRows(path) {
  try {
    const resp = await fetch(`${window.hlx?.codeBasePath || ''}${path}.plain.html`);
    if (!resp.ok) return [];
    const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
    return [...doc.querySelectorAll('.news-media > div')];
  } catch (e) {
    return [];
  }
}

/** split one row's nodes into card groups on the <h3>; a leading picture/date opens the card */
function segment(nodes) {
  const groups = [];
  let pending = [];
  let cur = null;
  nodes.forEach((n) => {
    if (n.tagName === 'H3') {
      cur = [...pending, n];
      pending = [];
      groups.push(cur);
    } else if (cur && !isMedia(n) && !cur.after && n.tagName === 'P') {
      cur.push(n);
      cur.after = true; // one summary paragraph after the title; the next text opens the next card
    } else {
      pending.push(n);
    }
  });
  return { groups, rest: pending };
}

function details(href, title, external, date, tab) {
  const link = el('a', 'nm-card-link', el('span', 'nm-card-icon', iconImg('arrow-right.svg', `Read more about ${title}`, 12, 10)));
  link.href = href;
  link.title = title;
  link.tabIndex = -1;
  link.target = external ? '_blank' : '_self';
  const meta = el('div', 'nm-card-meta');
  if (date) meta.append(date);
  meta.append(el('div', 'nm-card-type', iconImg(TAB_ICONS[tab.id] || 'news.svg', tab.alt, 18, 14)));
  return el('div', 'nm-card-details', link, meta);
}

function buildCard(nodes, tab) {
  const heading = nodes.find((n) => n.tagName === 'H3');
  const hIdx = nodes.indexOf(heading);
  const media = nodes.find(isMedia);
  const date = nodes.find((n, i) => i < hIdx && n.tagName === 'P' && !isMedia(n));
  const copy = nodes.filter((n, i) => i > hIdx && !isMedia(n));
  const used = new Set([heading, media, date, ...copy]);
  const extra = nodes.filter((n) => !used.has(n));

  const link = heading.querySelector('a[href]')
    || nodes.map((n) => n.querySelector('a[href]')).find(Boolean);
  const href = link ? link.getAttribute('href') : '';
  if (link) link.replaceWith(...link.childNodes); // EW6
  const title = heading.textContent.trim();
  const external = isExternal(href);

  const card = el('article', 'nm-card');
  card.dataset.type = tab.id;
  const overlay = el('a', 'nm-card-overlay');
  overlay.href = href;
  overlay.title = title;
  overlay.target = external ? '_blank' : '_self';
  if (external) overlay.rel = 'noopener';
  card.append(overlay);
  if (media) card.append(el('span', 'nimg-r nm-card-media', el('span', 'nimg-r-pad'), media));
  const content = el('div', 'nm-card-content', el('div', 'nm-card-title', heading));
  if (copy.length) content.append(el('div', 'nm-card-copy', ...copy));
  if (extra.length) content.append(el('div', 'nm-card-extra', ...extra));
  content.append(details(href, title, external, date ? el('div', 'nm-card-date', date) : null, tab));
  card.append(content);
  return {
    el: card, tab: tab.id, title: title.toLowerCase(), path: pathOf(href),
  };
}

/* ---------- index top-up (listings contract) ---------- */

function indexCard(row, tab) {
  const t = (tag, text) => {
    const n = document.createElement(tag);
    n.textContent = text;
    return n;
  };
  const d = new Date(row['publication-date'] || '');
  const label = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const date = Number.isNaN(d.getTime()) ? null : el('div', 'nm-card-date', t('p', label.replace(/ /g, '-')));
  const card = el('article', 'nm-card');
  card.dataset.type = tab.id;
  const overlay = el('a', 'nm-card-overlay');
  overlay.href = row.path;
  overlay.title = row.title;
  card.append(overlay);
  if (row.image && !/default-meta-image/.test(row.image)) {
    const img = document.createElement('img');
    img.src = row.image;
    img.alt = '';
    img.loading = 'lazy';
    card.append(el('span', 'nimg-r nm-card-media', el('span', 'nimg-r-pad'), img));
  }
  const content = el('div', 'nm-card-content', el('div', 'nm-card-title', t('h3', row.title)));
  if (row.description) content.append(el('div', 'nm-card-copy', t('p', row.description)));
  content.append(details(row.path, row.title, false, date, tab));
  card.append(content);
  return {
    el: card,
    tab: tab.id,
    title: row.title.toLowerCase(),
    path: pathOf(row.path),
    time: d.getTime() || 0,
  };
}

async function readIndex() {
  try {
    const resp = await fetch(`${window.hlx?.codeBasePath || ''}/query-index.json?limit=2000`);
    if (!resp.ok) return [];
    const json = await resp.json();
    return (json.data || []).filter((r) => /^\/article\/[^/]+$/.test(r.path || '') && r.title);
  } catch (e) {
    return [];
  }
}

function lazyIcons(root) {
  const imgs = root.querySelectorAll('img[data-lazy-src]');
  const swap = (img) => {
    img.src = img.dataset.lazySrc;
    img.removeAttribute('data-lazy-src');
  };
  if (!('IntersectionObserver' in window)) {
    imgs.forEach(swap);
    return;
  }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      swap(e.target);
      io.unobserve(e.target);
    }
  }), { rootMargin: '200px' });
  imgs.forEach((img) => io.observe(img));
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .nm')) return; // EW9 re-entrant
  const rows = [...block.children];

  let heading = null;
  let banner = null;
  const headRest = [];
  const tabs = [];
  const items = [];
  const rest = [];
  let tab = null;
  const ensureTab = () => {
    if (!tab) {
      tab = {
        id: 'media-coverage', label: null, alt: 'media coverage', href: '#',
      };
      tabs.push(tab);
    }
    return tab;
  };

  const refs = [];
  rows.forEach((row) => {
    const nodes = rowNodes(row);
    if (!nodes.length) return;
    const ref = fragmentRef(nodes);
    if (ref) {
      refs.push({ path: ref, tab });
      return;
    }
    if (isTabRow(nodes)) {
      const p = nodes[0];
      const a = p.querySelector('a[href]');
      const href = a.getAttribute('href');
      let id = slug(a.textContent);
      try {
        id = new URL(href, window.location.origin).searchParams.get('tab') || id;
      } catch (e) { /* label slug */ }
      a.replaceWith(...a.childNodes); // EW6: the tab item is the link
      tab = {
        id, label: p, alt: id.replace(/-/g, ' '), href,
      };
      tabs.push(tab);
      return;
    }
    const h3s = nodes.filter((n) => n.tagName === 'H3');
    if (!h3s.length) {
      if (!items.length && !tab) {
        nodes.forEach((n) => {
          if (!heading && /^H[12]$/.test(n.tagName)) heading = n;
          else if (!banner && isMedia(n)) banner = n.matches('picture, img') ? n : n.querySelector('picture') || n;
          else headRest.push(n);
        });
      } else rest.push(...nodes);
      return;
    }
    const seg = segment(nodes);
    seg.groups.forEach((g) => items.push(buildCard(g, ensureTab())));
    rest.push(...seg.rest);
  });
  if (!tabs.length) ensureTab();

  // layout
  const nm = el('div', 'nm');
  if (heading) nm.append(el('div', 'nm-heading', heading));
  if (headRest.length) nm.append(el('div', 'nm-intro', ...headRest));
  if (banner) {
    // live next/image declares the banner 1600 x 250 (intrinsic: never wider than 1600px)
    nm.append(el('div', 'nm-banner', intrinsic(1600, 250, banner)));
  }

  const root = el('div', 'nm-tabs');
  const nav = el('div', 'nm-tabs-nav');
  nav.setAttribute('role', 'tablist');
  const select = el('select', 'nm-select');
  select.name = 'tabfilter';
  select.title = 'Filter by';
  const tabEls = tabs.map((t, i) => {
    const a = el('a', 'nm-tabs-item', el('div', '', iconImg(TAB_ICONS[t.id] || 'news.svg', '', 20, 20, true)));
    a.href = t.href || '#';
    a.setAttribute('role', 'tab');
    a.dataset.tab = t.id;
    if (t.label) a.append(el('div', 'nm-tabs-title', t.label));
    nav.append(a);
    const opt = document.createElement('option');
    opt.id = String(i);
    opt.value = t.id;
    opt.textContent = t.label ? t.label.textContent.trim() : t.alt; // EW4 presentational copy
    select.append(opt);
    return a;
  });

  const searchImg = document.createElement('img');
  searchImg.className = 'nimg-img';
  searchImg.src = `${ICON_BASE}/search.svg`;
  searchImg.alt = 'Search';
  searchImg.width = 12;
  searchImg.height = 12;
  const input = document.createElement('input');
  input.className = 'nm-tabs-input';
  input.placeholder = 'Search Items';
  input.type = 'text';
  input.name = 'search';
  input.title = 'Search Items';
  const filter = el('div', 'nm-tabs-filter', el('div', 'nm-tabs-search', el('span', 'nm-tabs-search-icon', intrinsic(12, 12, searchImg)), input));

  const grid = el('div', 'nm-grid');
  items.forEach((it) => grid.append(it.el));
  const empty = el('p', 'nm-grid-empty');
  empty.textContent = 'No items found.';
  empty.hidden = true;
  const more = el('a', 'btn-cta btn-cta-yellow btn-cta-small nm-more-btn');
  more.textContent = 'Load More Items..';
  more.title = 'Load More Items';
  more.setAttribute('aria-label', 'Load More Items');
  const panel = el('div', '', grid, empty, el('div', 'nm-more', more));
  panel.id = 'panel';
  if (rest.length) panel.append(el('div', 'nm-rest', ...rest));
  root.append(nav, el('div', 'nm-tabs-select', select), filter, panel);
  nm.append(root);
  block.replaceChildren(nm);

  const params = new URLSearchParams(window.location.search);
  const state = {
    tab: tabs.some((t) => t.id === params.get('tab')) ? params.get('tab') : tabs[0].id,
    query: '',
    shown: PAGE,
  };

  const render = () => {
    const q = state.query.toLowerCase();
    const matches = items.filter((it) => it.tab === state.tab && (!q || it.title.includes(q)));
    const visible = new Set(matches.slice(0, state.shown));
    items.forEach((it) => {
      it.el.hidden = !visible.has(it);
    });
    empty.hidden = matches.length > 0;
    more.hidden = matches.length <= state.shown;
    more.href = `${window.location.pathname}?tab=${state.tab}#`;
    tabEls.forEach((a) => {
      const on = a.dataset.tab === state.tab;
      a.classList.toggle('nm-tabs-item-active', on);
      a.setAttribute('aria-selected', String(on));
    });
    select.value = state.tab;
  };

  const activate = (id) => {
    state.tab = id;
    state.shown = PAGE;
    render();
  };
  tabEls.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    activate(a.dataset.tab);
  }));
  select.addEventListener('change', () => activate(select.value));
  input.addEventListener('input', () => {
    state.query = input.value.trim();
    state.shown = PAGE;
    render();
  });
  more.addEventListener('click', (e) => {
    e.preventDefault();
    state.shown += PAGE;
    render();
  });
  render();
  lazyIcons(nm);

  // continuation documents (a DA document holds at most 200 images): their tab rows select an
  // existing tab by id, their card rows join it in order. Editable in their own document.
  const byId = new Map(tabs.map((t) => [t.id, t]));
  const loaded = await Promise.all(refs.map((r) => fragmentRows(r.path)));
  let added = 0;
  loaded.forEach((frows, i) => {
    let cur = refs[i].tab || tabs[0];
    frows.forEach((row) => {
      const nodes = rowNodes(row);
      if (!nodes.length || fragmentRef(nodes)) return;
      if (isTabRow(nodes)) {
        const a = nodes[0].querySelector('a[href]');
        let id = slug(a.textContent);
        try {
          id = new URL(a.getAttribute('href'), window.location.origin).searchParams.get('tab') || id;
        } catch (e) { /* label slug */ }
        cur = byId.get(id) || cur;
        return;
      }
      segment(nodes).groups.forEach((g) => {
        const it = buildCard(g, cur);
        grid.append(it.el);
        items.push(it);
        added += 1;
      });
    });
  });
  if (added) {
    lazyIcons(grid);
    render();
  }

  // index top-up (document-first): never blocks or breaks the authored listing
  const idx = await readIndex();
  if (!idx.length) return;
  const known = new Set(items.map((it) => it.path));
  const extra = idx.filter((r) => !known.has(pathOf(r.path))).map((r) => {
    const tags = String(r.tags || '').toLowerCase().split(',').map((s) => slug(s));
    const type = slug(String(r['news-type'] || ''));
    const id = (byId.has(type) && type !== 'news') ? type : tags.find((s) => byId.has(s));
    return id ? indexCard(r, byId.get(id)) : null;
  }).filter(Boolean).sort((a, b) => b.time - a.time);
  if (!extra.length) return;
  extra.forEach((it) => {
    grid.append(it.el);
    items.push(it);
  });
  lazyIcons(grid);
  render();
}
