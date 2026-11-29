/**
 * blog-list — "Browse All Blogs": section title, keyword search, the card grid and the pager of
 * the /blogs listing (prototype section .bl-list, unit .blog-card; live: BlogListing grid).
 * Schema: stardust/eds-schema/blogs.json (section bl-list, 15 × A.blog-card + pager).
 * Decode tier: reconstructive (repeat group).
 *
 * Authoring — container shape:
 *   row 1 (head): <h2> section title
 *   one row per post: picture | <p> date, <h3><a href="/blogs/…">title</a></h3>, <p> summary
 *   (flattened single-cell content is segmented on the card heading tag; leftovers stay visible)
 *
 * Listings contract (stardust/dynamic-features.md #4, index-backed, document-first): the authored
 * rows ARE the listing, in authored order. When /query-index.json serves blog-post rows
 * (`/blogs/*`: title, description, image, publication-date), posts not authored are topped up
 * after them (newest first) and authored cards without a picture take the index image. No index,
 * an empty one or a post that is not delivered yet never breaks the listing.
 *
 * Behaviour restored from live (replica captureState): client-side pagination, 15 per page
 * >= 1024px and 5 per page below (pager "1 2 3 4" / "1 2 3 … 12"), an animate-pulse skeleton
 * while the page changes, keyword search over title + summary (live behaviour not observed:
 * every word must match, case-insensitive). Card hover: lift, image zoom, arrow rotate (CSS).
 *
 * Card-as-link (EW6): the title anchor's href makes the card <a>; the authored anchor is unwrapped.
 * The mobile date is a presentational clone of the authored date (EW4).
 * @ew-exempt all index top-up cards — index-driven, not authored rows
 */

const DESK = '(width >= 1024px)';
const SKELETON_MS = 450;

const ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" class="bll-arrow"><path d="M3 8H13" stroke="white" stroke-width="1.8" stroke-linecap="round"></path><path d="M9 4L13 8L9 12" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
const PREV = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="20" viewBox="0 0 10 20" fill="none" aria-hidden="true"><path d="M7.5 17.5C7.18 17.5 6.86 17.378 6.616 17.134L.366 10.884C-.122 10.396-.122 9.604.366 9.116L6.616 2.866C7.105 2.378 7.896 2.378 8.384 2.866 8.872 3.354 8.872 4.146 8.384 4.634L3.018 10 8.385 15.367C8.873 15.856 8.873 16.647 8.385 17.135 8.141 17.379 7.82 17.5 7.5 17.5Z" fill="white"></path></svg>';
const NEXT = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="20" viewBox="0 0 10 20" fill="none" aria-hidden="true"><path d="M2.5 17.5C2.18 17.5 1.86 17.378 1.616 17.134 1.128 16.646 1.128 15.855 1.616 15.366L6.984 10 1.616 4.633C1.128 4.145 1.128 3.354 1.616 2.865 2.105 2.377 2.896 2.377 3.384 2.865L9.634 9.115C10.122 9.604 10.122 10.395 9.634 10.883L3.384 17.133C3.14 17.379 2.82 17.5 2.5 17.5Z" fill="white"></path></svg>';

function div(className, ...kids) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...kids);
  return d;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isMedia = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');
const pathOf = (href) => {
  try {
    return new URL(href, window.location.origin).pathname.replace(/\/$/, '');
  } catch (e) {
    return href;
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

/** most frequent heading tag below the section title = the card boundary */
function cardTag(nodes) {
  const counts = {};
  nodes.filter(isHeading).forEach((h) => {
    counts[h.tagName] = (counts[h.tagName] || 0) + 1;
  });
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || b.localeCompare(a));
  return tags[0] || 'H3';
}

/** split a flat node list into card groups on the card heading; pre-heading nodes are buffered */
function segment(nodes, tag) {
  const groups = [];
  let pending = [];
  let cur = null;
  nodes.forEach((n) => {
    if (n.tagName === tag) {
      cur = [...pending, n];
      pending = [];
      groups.push(cur);
    } else if (cur && !isMedia(n) && !cur.after) {
      cur.push(n);
      cur.after = true; // one summary paragraph after the title; the next text opens the next card
    } else {
      pending.push(n);
    }
  });
  return { groups, rest: pending };
}

function buildCard(nodes, tag) {
  const heading = nodes.find((n) => n.tagName === tag);
  const hIdx = nodes.indexOf(heading);
  const media = nodes.find(isMedia);
  const date = nodes.find((n, i) => i < hIdx && n.tagName === 'P' && !isMedia(n));
  const descs = nodes.filter((n, i) => i > hIdx && !isMedia(n));
  const used = new Set([heading, media, date, ...descs]);
  const extra = nodes.filter((n) => !used.has(n));

  const link = heading.querySelector('a[href]')
    || nodes.map((n) => n.querySelector('a[href]')).find(Boolean);
  const card = document.createElement('a');
  card.className = 'bll-card';
  if (link) {
    card.href = link.getAttribute('href');
    link.replaceWith(...link.childNodes); // EW6
  }
  const title = heading.textContent.trim();
  card.setAttribute('aria-label', `Read ${title} blog`);

  const text = div('bll-text');
  const foot = div('bll-foot');
  if (date) {
    text.append(div('bll-date bll-date-desk', date));
    const copy = stripInstrumentation(date.cloneNode(true));
    foot.append(div('bll-date bll-date-mob', copy));
  }
  text.append(div('bll-title', heading));
  if (descs.length) text.append(div('bll-desc', ...descs));
  if (extra.length) text.append(div('bll-extra', ...extra));
  const go = document.createElement('span');
  go.className = 'bll-go';
  go.innerHTML = ARROW;
  foot.append(go);

  const mediaBox = div('bll-media');
  if (media) mediaBox.append(media);
  card.append(mediaBox, div('bll-body', text, foot));
  return {
    el: card,
    path: pathOf(card.getAttribute('href') || ''),
    search: `${title} ${descs.map((d) => d.textContent).join(' ')}`.toLowerCase(),
    mediaBox,
  };
}

/* ---------- index top-up (listings contract) ---------- */

function indexImage(src, alt) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || '';
  img.loading = 'lazy';
  return img;
}

function formatDate(v) {
  if (!v) return '';
  const n = Number(v);
  const d = Number.isFinite(n) && n > 0 ? new Date(n < 1e11 ? n * 1000 : n) : new Date(v);
  if (Number.isNaN(d.getTime())) return String(v);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function indexCard(row) {
  const p = (t, c) => {
    const el = document.createElement(c);
    el.textContent = t;
    return el;
  };
  const card = document.createElement('a');
  card.className = 'bll-card';
  card.href = row.path;
  card.setAttribute('aria-label', `Read ${row.title} blog`);
  const text = div('bll-text');
  const foot = div('bll-foot');
  const date = formatDate(row['publication-date']);
  if (date) {
    text.append(div('bll-date bll-date-desk', p(date, 'p')));
    foot.append(div('bll-date bll-date-mob', p(date, 'p')));
  }
  text.append(div('bll-title', p(row.title, 'h3')));
  if (row.description) text.append(div('bll-desc', p(row.description, 'p')));
  const go = document.createElement('span');
  go.className = 'bll-go';
  go.innerHTML = ARROW;
  foot.append(go);
  const mediaBox = div('bll-media');
  if (row.image) mediaBox.append(indexImage(row.image, row.title));
  card.append(mediaBox, div('bll-body', text, foot));
  return {
    el: card,
    path: pathOf(row.path),
    search: `${row.title} ${row.description || ''}`.toLowerCase(),
    mediaBox,
  };
}

async function readIndex() {
  try {
    const resp = await fetch(`${window.hlx?.codeBasePath || ''}/query-index.json?limit=2000`);
    if (!resp.ok) return [];
    const json = await resp.json();
    return (json.data || []).filter((r) => /^\/blogs\/[^/]+$/.test(r.path || '') && r.title);
  } catch (e) {
    return [];
  }
}

/* ---------- pager ---------- */

function pageList(cur, pages) {
  const set = new Set([1, pages]);
  const start = Math.max(1, Math.min(cur - 1, pages - 2));
  for (let i = start; i < start + 3 && i <= pages; i += 1) set.add(i);
  const sorted = [...set].filter((n) => n >= 1).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
}

function pagerItem(content, opts = {}) {
  const {
    label, page, current, disabled,
  } = opts;
  const li = document.createElement('li');
  li.className = 'bll-pg';
  let a;
  if (disabled || page === undefined) {
    a = document.createElement('span');
    if (disabled) li.classList.add('is-disabled');
  } else {
    a = document.createElement('a');
    a.href = page > 1 ? `?page=${page}` : window.location.pathname;
    a.dataset.page = page;
  }
  if (current) {
    li.classList.add('is-current');
    li.setAttribute('aria-current', 'page');
  }
  a.className = 'bll-pg-a';
  if (label) a.setAttribute('aria-label', label);
  if (typeof content === 'string' && content.startsWith('<svg')) {
    const btn = document.createElement('span');
    btn.className = 'bll-pg-btn';
    btn.innerHTML = content;
    a.append(btn);
  } else {
    a.textContent = content;
  }
  li.append(a);
  return li;
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .bll-head')) return; // EW9 re-entrant
  const rows = [...block.children];
  const all = rows.flatMap(rowNodes);
  const tag = cardTag(all.filter((n) => n.tagName !== 'H1' && n.tagName !== 'H2'));

  const head = [];
  const groups = [];
  const rest = [];
  rows.forEach((row) => {
    const nodes = rowNodes(row);
    const n = nodes.filter((x) => x.tagName === tag).length;
    if (!n) {
      (groups.length ? rest : head).push(...nodes);
    } else if (n === 1) {
      groups.push(nodes);
    } else {
      // flattened: many cards in one row
      const firstCard = nodes.findIndex((x) => x.tagName === tag || isMedia(x));
      const lead = nodes.slice(0, Math.max(0, firstCard));
      const leadHead = lead.filter((x) => isHeading(x));
      if (!groups.length) head.push(...leadHead);
      const seg = segment(nodes.filter((x) => !leadHead.includes(x)), tag);
      groups.push(...seg.groups);
      rest.push(...seg.rest);
    }
  });

  const items = groups.map((g) => buildCard(g, tag));

  // head: title + search
  const headBox = div('bll-head');
  const title = head.find(isHeading);
  if (title) headBox.append(div('bll-title-h', title));
  const others = head.filter((x) => x !== title);
  if (others.length) headBox.append(div('bll-intro', ...others));
  const input = document.createElement('input');
  input.className = 'bll-input';
  input.type = 'text';
  input.placeholder = 'SEARCH KEYWORDS';
  input.setAttribute('aria-label', 'Search keywords');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bll-search-btn';
  btn.textContent = 'Search';
  headBox.append(div('bll-search', div('bll-search-field', input), btn));

  const grid = div('bll-grid');
  const empty = document.createElement('p');
  empty.className = 'bll-empty';
  empty.textContent = 'No blogs found';
  empty.hidden = true;
  const makePager = (mode) => {
    const nav = document.createElement('nav');
    nav.className = `bll-pager bll-pager-${mode}`;
    nav.setAttribute('aria-label', 'Blog pages');
    nav.dataset.mode = mode;
    const ul = document.createElement('ul');
    ul.className = 'bll-pg-list';
    nav.append(ul);
    return nav;
  };
  const pagers = { desk: makePager('desk'), mob: makePager('mob') };

  const children = [headBox, div('bll-grid-wrap', grid), empty, pagers.desk, pagers.mob];
  if (rest.length) children.push(div('bll-rest', ...rest));
  block.replaceChildren(...children);

  const mq = window.matchMedia(DESK);
  const params = new URLSearchParams(window.location.search);
  const state = {
    items,
    query: '',
    page: {},
  };
  const startPage = Math.max(1, parseInt(params.get('page'), 10) || 1);
  state.page[mq.matches ? 'desk' : 'mob'] = startPage;
  state.items.forEach((it) => grid.append(it.el));

  const filtered = () => {
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return state.items;
    return state.items.filter((it) => words.every((w) => it.search.includes(w)));
  };

  const PER = { desk: 15, mob: 5 };
  const mode = () => (mq.matches ? 'desk' : 'mob');

  // both pagers are rendered (desk 15 / mob 5 per page, CSS shows one); the grid follows the
  // pager of the current breakpoint
  const render = () => {
    const shown = filtered();
    Object.keys(PER).forEach((m) => {
      const pages = Math.max(1, Math.ceil(shown.length / PER[m]));
      const cur = Math.min(state.page[m] || 1, pages);
      state.page[m] = cur;
      const lis = [];
      lis.push(pagerItem(PREV, { label: 'Previous', page: cur - 1, disabled: cur === 1 }));
      pageList(cur, pages).forEach((n) => {
        lis.push(n === '…' ? pagerItem('…') : pagerItem(String(n), { page: n, current: n === cur }));
      });
      lis.push(pagerItem(NEXT, { label: 'Next', page: cur + 1, disabled: cur === pages }));
      pagers[m].firstElementChild.replaceChildren(...lis);
      pagers[m].hidden = !shown.length;
    });
    const m = mode();
    const from = (state.page[m] - 1) * PER[m];
    const visible = new Set(shown.slice(from, from + PER[m]));
    state.items.forEach((it) => {
      it.el.hidden = !visible.has(it);
    });
    empty.hidden = shown.length > 0;
  };

  let timer;
  const go = (page, m = mode()) => {
    if (page) state.page[m] = page;
    else state.page = {};
    const url = new URL(window.location.href);
    if (page > 1) url.searchParams.set('page', page);
    else url.searchParams.delete('page');
    window.history.replaceState(null, '', url);
    window.clearTimeout(timer);
    block.classList.add('is-loading');
    const { top } = headBox.getBoundingClientRect();
    if (top < 0) headBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    timer = window.setTimeout(() => {
      block.classList.remove('is-loading');
      render();
    }, SKELETON_MS);
  };

  Object.values(pagers).forEach((nav) => nav.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-page]');
    if (!a) return;
    e.preventDefault();
    if (!a.closest('.is-current')) go(Number(a.dataset.page), nav.dataset.mode);
  }));
  const search = () => {
    state.query = input.value.trim();
    go(0);
  };
  btn.addEventListener('click', search);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') search();
  });
  mq.addEventListener('change', render);
  render();

  // index top-up (document-first): never blocks or breaks the authored listing
  const rowsIdx = await readIndex();
  if (!rowsIdx.length) return;
  const byPath = new Map(rowsIdx.map((r) => [pathOf(r.path), r]));
  state.items.forEach((it) => {
    const r = byPath.get(it.path);
    if (r && r.image && !it.mediaBox.querySelector('img')) it.mediaBox.append(indexImage(r.image, r.title));
  });
  const known = new Set(state.items.map((it) => it.path));
  const time = (r) => {
    const v = r['publication-date'];
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) return n < 1e11 ? n * 1000 : n;
    return Date.parse(v) || 0;
  };
  const extra = rowsIdx.filter((r) => !known.has(pathOf(r.path)))
    .sort((a, b) => time(b) - time(a))
    .map(indexCard);
  if (!extra.length) return;
  extra.forEach((it) => grid.append(it.el));
  state.items.push(...extra);
  render();
}
