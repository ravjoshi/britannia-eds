/**
 * leadership — "Leadership": the display title, the group tabs (a dark select under 768px) and the
 * active group's leader cards — a centred wrapping grid from 768px, a one-per-view slider with
 * round arrows below (live layout.leadership: Tabs + Select + react-slick, anchor #leadership).
 * Schema: stardust/eds-schema/about-us.json § leadership (heading; 3 × A.tabs-tab-nav-item;
 * 12 × DIV.lc-leader-card for the captured Board of Directors panel).
 * Decode tier: reconstructive container — rows classified by content, never by index.
 *
 * Authoring rows:
 *   1. head — the <h2> title
 *   then per group: a one-cell row holding the group name paragraph (the tab label), followed by
 *   one row per leader: cell 1 the portrait (picture); cell 2 the name paragraph, then the
 *   designation paragraph. Any number of groups and leaders.
 *
 * Behaviour restored (captureState): the tab / select switches the panel to that group's cards
 * (live fetches each group; here every group is authored). As on live, the grid (>= 768px) and the
 * slider (< 768px) never coexist: the cards move between them on the breakpoint.
 * @ew-exempt <option> — the select's options are derived copies of the authored tab labels
 *   (the labels themselves stay editable in the tabs).
 */

const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27250%27%20height=%27250%27/%3e';

function el(tag, className, ...nodes) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...nodes);
  return node;
}

function frame(media) {
  const sizer = el('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER;
  return el('span', 'nimg', el('span', 'nimg-sz', sizer), media);
}

const cells = (row) => [...row.children];
const kids = (row) => [...row.querySelectorAll(':scope > div > *')];

function leaderCard(row) {
  const media = row.querySelector('picture') || row.querySelector('img');
  const texts = kids(row).filter((n) => !n.matches('picture, img') && !n.querySelector('picture, img'));
  const card = el('div', 'lc-leader-card');
  if (media) card.append(el('div', 'lc-leader-image', frame(media)));
  const info = el('div', 'lc-leader-info');
  const [name, ...title] = texts;
  if (name) info.append(el('div', 'lc-leader-name', name));
  if (title.length) info.append(el('div', 'lc-leader-title', ...title));
  card.append(info);
  return card;
}

function arrowButton(dir, label) {
  const b = el('button', `cs-slick-arrows cs-${dir}-button`);
  b.type = 'button';
  b.setAttribute('aria-label', label);
  return b;
}

/* one-per-view slider (live react-slick, .5s ease, no loop; arrows step one slide) */
function buildSlider(count) {
  const prev = arrowButton('prev', 'Previous Slide');
  const next = arrowButton('next', 'Next Slide');
  const track = el('div', 'ld-track');
  const shells = [];
  for (let k = 0; k < count; k += 1) {
    const shell = el('div', 'ld-slide-in');
    shells.push(shell);
    const s = el('div', 'ld-slide', el('div', '', shell));
    if (k) s.setAttribute('aria-hidden', 'true');
    track.append(s);
  }
  const list = el('div', 'ld-list', track);
  const root = el('div', 'cs-carousel ld-slider-wrapper', prev, list, next);
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'Carousel');
  root.setAttribute('aria-live', 'polite');
  let pos = 0;
  const render = () => {
    const w = track.children[0] ? track.children[0].getBoundingClientRect().width : 0;
    track.style.transition = 'transform .5s ease';
    track.style.transform = `translateX(${-pos * w}px)`;
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= count - 1);
    [...track.children].forEach((s, k) => {
      if (k === pos) s.removeAttribute('aria-hidden');
      else s.setAttribute('aria-hidden', 'true');
    });
  };
  prev.addEventListener('click', () => {
    pos = Math.max(0, pos - 1);
    render();
  });
  next.addEventListener('click', () => {
    pos = Math.min(count - 1, pos + 1);
    render();
  });
  const reset = () => {
    pos = 0;
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';
    prev.classList.add('is-disabled');
    next.classList.toggle('is-disabled', count <= 1);
  };
  reset();
  return { root, shells, reset };
}

export default function decorate(block) {
  const head = [];
  const groups = [];
  [...block.children].forEach((row) => {
    const hasMedia = !!row.querySelector('picture, img');
    if (!hasMedia && row.querySelector('h1, h2, h3') && !groups.length) {
      head.push(...kids(row));
    } else if (!hasMedia && cells(row).length < 2) {
      if (row.textContent.trim()) groups.push({ label: kids(row), rows: [] });
    } else {
      if (!groups.length) groups.push({ label: [], rows: [] });
      groups[groups.length - 1].rows.push(row);
    }
  });

  const parts = [];
  const title = el('div', 'tw-w-full tw-pointer');
  head.forEach((n) => title.append(n.matches('h1, h2, h3, h4') ? el('div', 'ld-heading', n) : n));
  parts.push(title);

  const nav = el('div', 'tabs-tab-header-nav');
  nav.setAttribute('role', 'tablist');
  const select = el('select', 'sel-select sel-dark tw-w-full');
  select.title = 'Filter by';
  select.setAttribute('aria-label', 'Filter by');
  const panel = el('div', 'ld-panel');
  panel.id = 'panel';

  const mq = window.matchMedia('(width < 768px)');
  const built = groups.map((g, k) => {
    const tab = el('a', 'tabs-tab-nav-item');
    tab.href = '#';
    tab.setAttribute('role', 'tab');
    tab.dataset.tab = k;
    tab.append(el('div', 'tabs-title', ...g.label));
    nav.append(tab);
    const opt = el('option');
    opt.id = k;
    opt.textContent = g.label.map((n) => n.textContent).join(' ').trim();
    select.append(opt);
    const cards = g.rows.map(leaderCard);
    const grid = el('div', 'ld-content-wrapper');
    const slider = buildSlider(cards.length);
    const mobile = el('div', 'ld-content-wrapper-mobile', slider.root);
    const group = el('div', 'ld-group');
    return {
      tab, cards, grid, mobile, slider, group,
    };
  });

  const place = () => {
    built.forEach((b) => {
      if (mq.matches) {
        b.cards.forEach((c, k) => b.slider.shells[k].append(c));
        b.grid.remove();
        if (!b.mobile.parentNode) b.group.append(b.mobile);
        b.slider.reset();
      } else {
        b.cards.forEach((c) => b.grid.append(c));
        b.mobile.remove();
        if (!b.grid.parentNode) b.group.prepend(b.grid);
      }
    });
  };

  const activate = (n) => {
    built.forEach((b, k) => {
      const on = k === n;
      b.tab.classList.toggle('tabs-active', on);
      b.tab.classList.toggle('tabs-border-red', on);
      b.tab.setAttribute('aria-selected', String(on));
      b.group.hidden = !on;
    });
    select.selectedIndex = n;
    if (built[n]) built[n].slider.reset();
  };

  built.forEach((b, k) => {
    panel.append(b.group);
    b.tab.addEventListener('click', (e) => {
      e.preventDefault();
      activate(k);
    });
  });
  select.addEventListener('change', () => activate(select.selectedIndex));

  if (built.length > 1 || (built[0] && built[0].label.length)) {
    parts.push(nav, el('div', 'ld-select-wrap', select));
  }
  parts.push(panel);
  block.id = block.id || 'leadership';
  block.replaceChildren(...parts);
  place();
  activate(0);
  mq.addEventListener('change', place);
}
