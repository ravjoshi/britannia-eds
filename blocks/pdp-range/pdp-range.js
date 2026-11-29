/**
 * pdp-range — "Explore the range" (live Tab): a variant tab rail (carousel ≥768, native
 * select <768) over one detail pane per variant (pack images with thumbnails, description,
 * product highlights, shop-online links).
 *
 * Schema: stardust/eds-schema/product-good-day.json (section pdp-range).
 * Decode tier: reconstructive (repeat group — authors add/remove variants per product).
 * The section title ("Explore the range") is default content above the block.
 *
 * Authoring:
 *   - labels row (optional, no picture, no heading): <p>Product highlights</p> | <p>Shop online</p>
 *     — shown once, in the active pane
 *   - one row per variant:
 *       cell 1 (tab):  <picture> tab thumbnail, <p> brand, <p> variant short name
 *       cell 2 (pane): <h3> variant name, <picture> pack image(s) (first = shown),
 *                      <p> description, <ul> highlights (each <li>: <picture> icon + label),
 *                      <ul> shop links (each <li>: <picture> retailer logo + <a> retailer)
 *     the first variant row is active at load; a single variant hides the tab rail (live has none).
 * Behaviour: tab / select switch the active pane; pane thumbnails switch the shown image;
 * the tab rail slides one tab per arrow click (.5s, non-infinite).
 * The native select's options repeat the variant names (runtime UI text, the one place the
 * block writes words); the select's thumbnail and the pane thumbnails are presentational
 * clones (EW4).
 */

function wrapNode(node, className, tag = 'div') {
  const w = document.createElement(tag);
  w.className = className;
  w.append(node);
  return w;
}

function el(tag, className, attrs = {}) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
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

const media = (node) => (node.matches('picture, img') ? node : node.querySelector('picture, img'));

/** slick-like slide carousel: one step per arrow, non-infinite, prev disabled at start */
function slideCarousel(root, slides) {
  const prev = el('button', 'carousel-arrow carousel-prev is-disabled', { type: 'button', 'aria-label': 'Previous Slide' });
  const next = el('button', 'carousel-arrow carousel-next', { type: 'button', 'aria-label': 'Next Slide' });
  const list = el('div', 'carousel-list');
  const track = el('div', 'carousel-track');
  track.append(...slides);
  list.append(track);
  root.append(prev, list, next);
  let pos = 0;
  const width = () => (slides[0] ? slides[0].getBoundingClientRect().width : 0);
  const perView = () => {
    const w = width();
    return w ? Math.max(1, Math.round(list.getBoundingClientRect().width / w)) : 1;
  };
  const max = () => Math.max(0, slides.length - Math.floor(perView()));
  const render = (animate = true) => {
    pos = Math.min(pos, max());
    track.style.transition = animate ? 'transform .5s ease' : 'none';
    track.style.transform = pos ? `translateX(${-pos * width()}px)` : '';
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= max());
    root.classList.toggle('is-static', max() === 0); // all slides in view: no arrows, centred
  };
  prev.addEventListener('click', () => {
    if (pos > 0) pos -= 1;
    render();
  });
  next.addEventListener('click', () => {
    if (pos < max()) pos += 1;
    render();
  });
  if (window.ResizeObserver) new ResizeObserver(() => render(false)).observe(list);
  return { render };
}

function parseVariant(row) {
  const cells = [...row.children];
  const v = {
    tabPic: null,
    tabTexts: [],
    title: null,
    pics: [],
    desc: [],
    highlights: null,
    shop: null,
    rest: [],
  };
  // the tab cell: the first cell without a heading (fallback: everything before the heading)
  const paneCell = cells.find((c) => c.querySelector('h1, h2, h3, h4, h5, h6')) || cells[cells.length - 1];
  const tabCell = cells.find((c) => c !== paneCell);
  if (tabCell) {
    v.tabPic = tabCell.querySelector('picture, img');
    v.tabTexts = [...tabCell.querySelectorAll('p, h4, h5, h6')].filter((p) => p.textContent.trim() && !p.querySelector('picture, img'));
  }
  if (paneCell) {
    [...paneCell.children].forEach((node) => {
      if (!v.title && /^H[1-6]$/.test(node.tagName)) v.title = node;
      else if (node.matches('ul, ol')) {
        if (node.querySelector('a[href]') && !v.shop) v.shop = node;
        else if (!v.highlights) v.highlights = node;
        else v.rest.push(node);
      } else if (media(node)) {
        v.pics.push(...(node.matches('picture, img') ? [node] : node.querySelectorAll('picture')));
        if (node.textContent.trim()) v.desc.push(node); // text beside an image stays visible
      } else if (node.textContent.trim()) v.desc.push(node);
    });
  }
  return v;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pdp-range-header')) return; // EW9 re-entrant

  const rows = [...block.children];
  const isLabels = (r) => !r.querySelector('picture, img, h1, h2, h3, h4, h5, h6') && r.textContent.trim();
  const labelRow = rows.find(isLabels);
  const labels = labelRow ? [...labelRow.querySelectorAll('p, h4, h5, h6')].filter((p) => p.textContent.trim()) : [];
  const [highlightsLabel, shopLabel] = labels;
  const variants = rows.filter((r) => r !== labelRow).map(parseVariant)
    .filter((v) => v.title || v.tabPic || v.tabTexts.length);
  if (!variants.length) return;

  const header = el('div', 'pdp-range-header');
  const content = el('div', 'pdp-range-content');
  const carousel = el('div', 'carousel pdp-range-carousel');
  const selectWrap = el('div', 'pdp-range-select');
  const selectImg = el('span', 'pdp-range-select-img');
  const select = el('select', 'pdp-select', { 'aria-label': 'Select variant' });
  selectWrap.append(selectImg, select);

  const tabs = [];
  const panes = [];
  const slides = variants.map((v, i) => {
    const tab = el('div', 'pdp-tab', { role: 'tab', tabindex: '0', 'aria-selected': 'false' });
    if (v.tabPic) tab.append(wrapNode(v.tabPic, 'pdp-tab-img', 'span'));
    const [brand, name, ...more] = v.tabTexts;
    if (brand && name) {
      tab.append(wrapNode(brand, 'pdp-tab-brand'), wrapNode(name, 'pdp-tab-name'));
    } else if (brand) tab.append(wrapNode(brand, 'pdp-tab-name'));
    more.forEach((m) => tab.append(wrapNode(m, 'pdp-tab-name')));
    tabs.push(tab);

    const option = document.createElement('option');
    const optionName = (v.title || name || brand);
    option.textContent = optionName ? optionName.textContent.replace(/\s+/g, ' ').trim() : `${i + 1}`;
    option.value = String(i);
    select.append(option);

    // pane
    const pane = el('div', 'pdp-pane', { role: 'tabpanel' });
    const left = el('div', 'pdp-pane-left');
    const thumbs = el('div', 'pdp-pane-thumbs');
    const active = el('div', 'pdp-pane-active');
    const activeInner = el('span', 'pdp-pane-active-inner');
    active.append(activeInner);
    const frames = v.pics.map((pic, k) => {
      const frame = wrapNode(pic, `pdp-pane-img${k ? '' : ' is-active'}`, 'span');
      activeInner.append(frame);
      const thumb = el('button', `pdp-thumb${k ? '' : ' is-active'}`, { type: 'button', 'aria-label': `Image ${k + 1}` });
      const clone = stripInstrumentation(pic.cloneNode(true));
      clone.querySelectorAll('img').forEach((img) => { img.loading = 'lazy'; });
      thumb.append(wrapNode(clone, 'pdp-thumb-img', 'span'));
      thumbs.append(thumb);
      return frame;
    });
    [...thumbs.children].forEach((thumb, k) => {
      thumb.addEventListener('click', () => {
        [...thumbs.children].forEach((t) => t.classList.toggle('is-active', t === thumb));
        frames.forEach((f, j) => f.classList.toggle('is-active', j === k));
      });
    });
    left.append(thumbs, active);

    const right = el('div', 'pdp-pane-right');
    if (v.title) right.append(wrapNode(v.title, 'pdp-pane-title'));
    if (v.desc.length) {
      const desc = el('div', 'pdp-pane-desc');
      desc.append(...v.desc);
      right.append(desc);
    }
    const nutrients = el('div', 'pdp-nutrients');
    const nutrientsTitle = el('div', 'pdp-nutrients-title');
    nutrients.append(nutrientsTitle);
    if (v.highlights) {
      v.highlights.querySelectorAll(':scope > li').forEach((li) => {
        const pic = li.querySelector('picture, img');
        if (pic) li.prepend(wrapNode(pic, 'pdp-nutrient-icon', 'span'));
      });
      nutrients.append(wrapNode(v.highlights, 'pdp-nutrients-wrap'));
      right.append(nutrients);
    }
    const shop = el('div', 'pdp-shop');
    const shopTitle = el('div', 'pdp-shop-title');
    shop.append(shopTitle);
    if (v.shop) {
      v.shop.querySelectorAll(':scope > li').forEach((li) => {
        const a = li.querySelector('a[href]');
        const pic = li.querySelector('picture, img');
        if (a) {
          if (pic && !a.contains(pic)) a.prepend(wrapNode(pic, 'pdp-shop-icon', 'span'));
          if (/^https?:/.test(a.getAttribute('href'))) {
            a.target = '_blank';
            a.rel = 'noopener';
          }
        }
      });
      shop.append(wrapNode(v.shop, 'pdp-shop-links'));
      right.append(shop);
    }
    if (v.rest.length) right.append(...v.rest);
    pane.append(left, right);
    panes.push({ pane, nutrientsTitle, shopTitle });
    content.append(pane);

    return wrapNode(tab, 'carousel-slide');
  });

  const rail = slideCarousel(carousel, slides);
  carousel.querySelector('.carousel-track').setAttribute('role', 'tablist');
  header.append(carousel, selectWrap);

  const activate = (n) => {
    tabs.forEach((t, k) => {
      t.classList.toggle('is-active', k === n);
      t.setAttribute('aria-selected', String(k === n));
    });
    panes.forEach(({ pane, nutrientsTitle, shopTitle }, k) => {
      pane.classList.toggle('is-active', k === n);
      if (k === n) {
        // the authored labels are shown once, in the active pane (moved, never copied)
        if (highlightsLabel) nutrientsTitle.append(highlightsLabel);
        if (shopLabel) shopTitle.append(shopLabel);
      }
    });
    if (select.selectedIndex !== n) select.selectedIndex = n;
    const { tabPic } = variants[n];
    selectImg.replaceChildren();
    if (tabPic) {
      const clone = stripInstrumentation(tabPic.cloneNode(true));
      clone.querySelectorAll('img').forEach((img) => { img.alt = ''; });
      selectImg.append(clone);
    }
  };
  tabs.forEach((tab, k) => {
    tab.addEventListener('click', () => activate(k));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(k);
      }
    });
  });
  select.addEventListener('change', () => activate(select.selectedIndex));
  activate(0);

  // one variant: live renders the pane alone — the tab rail stays in the DOM (its authored
  // texts stay editable) but is hidden by .pdp-range-single
  block.classList.toggle('pdp-range-single', variants.length === 1);
  block.replaceChildren(header, content);
  rail.render(false);
}
