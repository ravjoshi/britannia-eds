/**
 * pdp-related — "More goodness for you" (live RelatedBrand): a rail of related brand cards,
 * each card one link to that brand's product page. Three per view ≥768, one per view below;
 * arrows only while some cards are out of view.
 *
 * Schema: stardust/eds-schema/product-good-day.json (section pdp-related).
 * Decode tier: reconstructive (repeat group — one row per related brand).
 * The section title and its "Related brands" line are default content above the block.
 *
 * Authoring — one row per brand, cells classified by content:
 *   <picture> pack image | <h3> brand name | <a href="/product/…">brand name</a>
 *   (the link label is read by assistive tech; the whole card is the click target)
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
    root.classList.toggle('is-static', max() === 0);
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

export default function decorate(block) {
  if (block.querySelector(':scope > .pdp-related-carousel')) return; // EW9 re-entrant

  const slides = [];
  [...block.children].forEach((row) => {
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    const pic = row.querySelector('picture, img');
    const link = row.querySelector('a[href]');
    if (!heading && !pic && !link) return;
    const card = el('div', 'pdp-brand');
    if (heading) card.append(wrapNode(heading, 'pdp-brand-name'));
    if (pic) card.append(wrapNode(pic, 'pdp-brand-img'));
    if (link) card.append(wrapNode(link.closest('p') || link, 'pdp-brand-link'));
    // leftovers: any other authored text stays visible in the card
    [...row.querySelectorAll('p, ul, ol')]
      .filter((p) => p.textContent.trim())
      .forEach((p) => card.append(p));
    slides.push(wrapNode(card, 'carousel-slide'));
  });
  if (!slides.length) return;

  const carousel = el('div', 'carousel pdp-related-carousel');
  const ctl = slideCarousel(carousel, slides);
  block.replaceChildren(carousel);
  ctl.render(false);
}
