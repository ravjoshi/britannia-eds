/**
 * news-carousel — "Britannia in the news": section title (cheese illustration below 640), an
 * infinite auto-playing rail of media-coverage cards (3 per view >= 1024, 2 >= 768, 1 below;
 * .5s linear slide, 2 s autoplay) and the "View All News & Media" pill.
 * Section schema: stardust/eds-schema/index.json (section news).
 * Decode tier: reconstructive (repeat group: news cards). Media-coverage items link OUT to the
 * publisher (stardust/dynamic-features.md row 3) — they are authored rows, not index entries.
 *
 * Authoring rows:
 *   1. head — the decorative illustration and the <h2> section title
 *   2..N one row per news item: cell 1 = the card image; cell 2 = the <h3> title linked to the
 *      article (external), the summary paragraph and the date paragraph ("27-Sep-2026")
 *   last: the "View All" link, bold (a primary button)
 */

const ICON_BASE = `${window.hlx?.codeBasePath || ''}/blocks/news-carousel`;
const AUTOPLAY_MS = 2000;
const DATE = /^\s*\d{1,2}[-\s][A-Za-z]{3,9}[-\s]\d{4}\s*$/;

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function arrow(dir) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `news-carousel-arrow news-carousel-arrow-${dir}`;
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous Slide' : 'Next Slide');
  return b;
}

function external(a, href, title) {
  a.href = href;
  a.title = title;
  if (/^https?:/.test(href) && !href.includes(window.location.host)) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
}

function buildCard(row) {
  const pic = row.querySelector('picture, img');
  const heading = row.querySelector('h2, h3, h4, h5, h6');
  const link = row.querySelector('a[href]');
  const title = (heading || link)?.textContent.trim() || '';
  const href = link ? link.getAttribute('href') : '';
  if (link) link.replaceWith(...link.childNodes);
  const paras = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const date = paras.length > 1 || DATE.test(paras[0]?.textContent || '')
    ? paras.filter((p) => DATE.test(p.textContent)).pop() : null;
  const copy = paras.filter((p) => p !== date);

  const card = document.createElement('article');
  card.className = 'news-card';
  if (href) {
    const overlay = document.createElement('a');
    overlay.className = 'news-card-overlay';
    external(overlay, href, title);
    card.append(overlay);
  }
  if (pic) card.append(div('news-card-img', pic));
  const content = div('news-card-content');
  if (heading) content.append(div('news-card-title', heading));
  if (copy.length) content.append(div('news-card-copy', ...copy));
  const details = div('news-card-details');
  if (href) {
    const go = document.createElement('a');
    go.className = 'news-card-link';
    go.tabIndex = -1;
    external(go, href, title);
    const img = document.createElement('img');
    img.src = `${ICON_BASE}/arrow-right.svg`;
    img.alt = `Read more about ${title}`;
    img.width = 12;
    img.height = 10;
    img.loading = 'lazy';
    go.append(div('news-card-icon', img));
    details.append(go);
  }
  if (date) details.append(div('news-card-date', date));
  content.append(details);
  card.append(content);
  return div('news-carousel-slide', card);
}

export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const head = div('news-carousel-head');
  const slides = [];
  const cta = div('news-carousel-cta');
  rows.forEach((row) => {
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading && heading.tagName === 'H2' && !row.querySelector('h3')) {
      const deco = row.querySelector('picture, img');
      if (deco) head.append(div('news-carousel-deco', deco));
      head.append(div('news-carousel-title', heading));
    } else if (heading) {
      slides.push(buildCard(row));
    } else if (row.querySelector('a[href]')) {
      [...row.querySelectorAll('a[href]')].forEach((a) => {
        a.title = 'Opens all news and Media';
        a.setAttribute('aria-label', 'Opens all news and Media');
        cta.append(a.closest('p') || a);
      });
    }
  });

  const track = div('news-carousel-track', ...slides);
  const list = div('news-carousel-list', track);
  const prev = arrow('prev');
  const next = arrow('next');
  const carousel = div('news-carousel-carousel', prev, list, next);
  block.replaceChildren(head, carousel);
  if (cta.children.length) block.append(cta);

  let pos = 0;
  const width = () => (slides[0] ? slides[0].getBoundingClientRect().width : 0);
  const perView = () => {
    const listWidth = list.getBoundingClientRect().width + 1;
    return Math.max(1, Math.floor(listWidth / (width() || 1)));
  };
  const max = () => Math.max(0, slides.length - perView());
  const render = () => {
    track.style.transform = `translateX(${-pos * width()}px)`;
  };
  const step = (dir) => {
    const m = max();
    if (dir < 0) pos = pos > 0 ? pos - 1 : m;
    else pos = pos < m ? pos + 1 : 0;
    render();
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = reduced ? null : setInterval(() => step(1), AUTOPLAY_MS);
  const restart = () => {
    if (!timer) return;
    clearInterval(timer);
    timer = setInterval(() => step(1), AUTOPLAY_MS);
  };
  prev.addEventListener('click', () => {
    step(-1);
    restart();
  });
  next.addEventListener('click', () => {
    step(1);
    restart();
  });
  window.addEventListener('resize', render);
}
