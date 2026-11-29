/**
 * careers-culture — the Careers culture switcher (live Culture_*): four image tab cards (>= 640px)
 * or an accordion of titles (< 640px), one active panel at a time; each panel holds a heading,
 * copy, an optional inner title and a slick-style rail of photo cards (4 / 2 / 1 per view at
 * >= 1024 / >= 640 / below; arrows step one card, disabled at the ends, hidden from 1024px).
 * Section schema: stardust/eds-schema/careers.json § careers-culture (4 × BUTTON.cr-tab,
 * 4 × DIV.cr-item; rail cards as no-href links, as on the source).
 * Decode tier: reconstructive (repeat groups), classified by content, never by row index.
 *
 * Authoring rows:
 *   tab row  — a row holding a heading: cell 1 the tab picture; cell 2 the tab <h3> + its
 *              one-line <p>; cell 3 the panel <h3>, its paragraphs and an optional <h4>
 *              inner title (the tab with no inner title leaves it out)
 *   card row — a row with no heading, after its tab row: cell 1 the picture, cell 2 the label <p>
 *
 * Motion (stardust/replica/progress.json types.careers.motion): tab card / rail card hover
 * scale 1.04, tab underline colour .4s, tab click and accordion click swap the panel.
 * The accordion heads repeat the tab title and line below 640px (presentational, EW4).
 */

const SIZER = (w, h) => `data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%27${w}%27%20height=%27${h}%27/%3e`;

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  node.removeAttribute('data-image-index');
  return node;
}

/* next/image layout=intrinsic: inline-block frame sized by a transparent sizer */
function frame(media, w, h) {
  const sizer = el('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER(w, h);
  return el('span', 'nimg', el('span', 'nimg-sizer', sizer), media);
}

const textParas = (cell) => [...cell.querySelectorAll('p')]
  .filter((p) => !p.querySelector('picture, img'));

function parse(block) {
  const tabs = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const hasHeading = !!row.querySelector('h1, h2, h3, h4, h5, h6');
    if (hasHeading) {
      const picCell = cells.find((c) => c.querySelector('picture, img'));
      const textCells = cells.filter((c) => c !== picCell);
      tabs.push({
        pic: picCell ? picCell.querySelector('picture') || picCell.querySelector('img') : null,
        tabCell: textCells[0] || null,
        panelCell: textCells[1] || null,
        cards: [],
      });
      return;
    }
    const tab = tabs[tabs.length - 1];
    if (!tab) return;
    const pic = row.querySelector('picture') || row.querySelector('img');
    // a one-paragraph cell can arrive as bare text: the cell itself is then the label (moved)
    const label = cells.filter((c) => !c.querySelector('picture, img') && c.textContent.trim())
      .flatMap((c) => (c.querySelector('p') ? textParas(c) : [c]))
      .filter((p) => p.textContent.trim());
    if (pic || label.length) tab.cards.push({ pic, label });
  });
  return tabs;
}

function buildCard({ pic, label }) {
  const link = el('a', 'cr-card-link');
  if (pic) link.append(el('span', 'cr-card-img', frame(pic, 380, 254)));
  link.append(el('div', 'cr-card-text', ...label));
  const card = el('div', 'cr-card', link, el('a', 'cr-card-launch'));
  return el('div', 'carousel-slide cr-rail-slide', card);
}

function arrow(dir, label) {
  const b = el('button', `carousel-arrow carousel-arrow-${dir}`);
  b.type = 'button';
  b.setAttribute('aria-label', label);
  return b;
}

/* slick-compatible slide rail: translateX track, one card per arrow click, no loop */
function wireRail(rail) {
  const track = rail.querySelector('.carousel-track');
  const list = rail.querySelector('.carousel-list');
  const prev = rail.querySelector('.carousel-arrow-prev');
  const next = rail.querySelector('.carousel-arrow-next');
  const items = track.children;
  if (!items.length) return;
  let pos = 0;
  const width = () => items[0].getBoundingClientRect().width || 1;
  const perView = () => Math.max(1, Math.round(list.getBoundingClientRect().width / width()));
  const max = () => Math.max(0, items.length - Math.floor(perView()));
  const render = () => {
    pos = Math.min(pos, max());
    track.style.transition = 'transform .5s ease';
    track.style.transform = pos ? `translateX(${-pos * width()}px)` : '';
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= max());
  };
  prev.addEventListener('click', () => {
    pos = Math.max(0, pos - 1);
    render();
  });
  next.addEventListener('click', () => {
    pos = Math.min(max(), pos + 1);
    render();
  });
  rail.carouselRender = render;
  prev.classList.add('is-disabled');
  next.classList.toggle('is-disabled', items.length <= 1);
}

export default function decorate(block) {
  const tabs = parse(block);
  if (!tabs.length) return;
  const uid = Math.random().toString(36).slice(2, 7);

  const tablist = el('div', 'careers-culture-tabs');
  tablist.setAttribute('role', 'tablist');
  const content = el('div', 'careers-culture-content');
  const tabEls = [];
  const accEls = [];
  const panels = [];

  tabs.forEach((t, i) => {
    const key = `${uid}-${i}`;
    const tabHeading = t.tabCell && t.tabCell.querySelector('h1, h2, h3, h4, h5, h6');
    const tabParas = t.tabCell ? textParas(t.tabCell) : [];

    // accordion head (< 640px): presentational copy of the tab title + line (EW4)
    const acc = el('div', 'cr-acc');
    acc.dataset.panel = `panel-${key}`;
    if (tabHeading) acc.append(el('div', 'cr-acc-title', stripInstrumentation(tabHeading.cloneNode(true))));
    if (tabParas.length) {
      acc.append(el('div', 'cr-acc-desc', ...tabParas.map((p) => stripInstrumentation(p.cloneNode(true)))));
    }

    // tab card (>= 640px): the authored picture, title and line, moved
    const tab = el('div', 'cr-tab');
    tab.id = `tab-${key}`;
    tab.tabIndex = 0;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `panel-${key}`);
    const body = el('div', 'cr-tab-body');
    if (tabHeading) body.append(tabHeading);
    body.append(...tabParas);
    const card = el('div', 'cr-tab-card');
    if (t.pic) card.append(el('span', 'cr-tab-img', frame(t.pic, 400, 527)));
    card.append(body);
    tab.append(card);

    // panel: heading + copy, the inner title slot (kept empty when none is authored), the rail
    const panel = el('div', 'cr-panel');
    panel.id = `panel-${key}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${key}`);
    const copy = el('div', 'careers-culture-copy');
    const inner = el('div', 'careers-culture-inner-title');
    if (t.panelCell) {
      const innerHeading = t.panelCell.querySelector('h4, h5, h6');
      [...t.panelCell.children].forEach((child) => {
        if (child === innerHeading) inner.append(child);
        else copy.append(child);
      });
    }
    const track = el('div', 'carousel-track', ...t.cards.map(buildCard));
    const rail = el(
      'div',
      'carousel cr-rail',
      arrow('prev', 'Previous Slide'),
      el('div', 'carousel-list', track),
      arrow('next', 'Next Slide'),
    );
    panel.append(copy, inner, rail);

    tablist.append(tab);
    content.append(el('div', 'cr-item', acc, panel));
    tabEls.push(tab);
    accEls.push(acc);
    panels.push(panel);
  });

  const show = (id) => {
    tabEls.forEach((t) => {
      const on = t.getAttribute('aria-controls') === id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.setAttribute('aria-expanded', String(on));
    });
    accEls.forEach((a) => a.classList.toggle('is-active', a.dataset.panel === id));
    panels.forEach((p) => {
      p.classList.toggle('is-hidden', p.id !== id);
      if (p.id === id) {
        const rail = p.querySelector('.cr-rail');
        if (rail && rail.carouselRender) rail.carouselRender();
      }
    });
  };

  tabEls.forEach((t) => {
    t.addEventListener('click', () => show(t.getAttribute('aria-controls')));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        show(t.getAttribute('aria-controls'));
      }
    });
  });
  accEls.forEach((a) => {
    a.addEventListener('click', () => show(a.classList.contains('is-active') ? '' : a.dataset.panel));
  });

  block.replaceChildren(tablist, content);
  panels.forEach((p) => wireRail(p.querySelector('.cr-rail')));
  show(panels[0].id);
}
