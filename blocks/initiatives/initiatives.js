/**
 * initiatives — "Initiatives": section title + a campaign-card carousel (4 per view >= 1024,
 * 2 >= 640, 1.1 below; .5s slide, 2 s autoplay, non-infinite: prev disabled at the start).
 * Section schema: stardust/eds-schema/index.json (section initiatives).
 * Decode tier: reconstructive (repeat group: campaign cards).
 *
 * Authoring rows:
 *   1. head — the <h2> section title
 *   2..N one row per campaign: cell 1 = the card image; cell 2 = the <h3> title linked to the
 *      campaign page, then the teaser paragraph. The whole card is the link (EW6: the authored
 *      anchor is unwrapped after its href is read).
 */

const ICON_BASE = `${window.hlx?.codeBasePath || ''}/blocks/initiatives`;
const AUTOPLAY_MS = 2000;

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function arrow(dir) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `initiatives-arrow initiatives-arrow-${dir}`;
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous Slide' : 'Next Slide');
  return b;
}

const headingOf = (row) => row.querySelector('h1, h2, h3, h4, h5, h6');

function buildCard(row) {
  const pic = row.querySelector('picture, img');
  const heading = headingOf(row);
  const link = row.querySelector('a[href]');
  const card = document.createElement('a');
  card.className = 'campaign-card';
  if (link) {
    card.href = link.getAttribute('href');
    card.title = (heading || link).textContent.trim();
    link.replaceWith(...link.childNodes);
  }
  const frame = div('campaign-card-frame');
  if (pic) frame.append(pic);
  const text = div('campaign-card-text');
  if (heading) text.append(div('campaign-card-title', heading));
  const copy = [...row.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  if (copy.length) text.append(div('campaign-card-copy', ...copy));
  const go = document.createElement('img');
  go.src = `${ICON_BASE}/campaign-button.svg`;
  go.alt = 'Back to top';
  go.width = 40;
  go.height = 40;
  go.loading = 'lazy';
  card.append(
    div('campaign-card-media', frame),
    div('campaign-card-body', text, div('campaign-card-foot', div('campaign-card-go', go))),
  );
  return div('initiatives-slide', card);
}

export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const head = div('initiatives-sec-head');
  const slides = [];
  rows.forEach((row) => {
    if (row.querySelector('picture, img') || row.querySelector('a[href]')) {
      slides.push(buildCard(row));
    } else {
      const h = headingOf(row);
      if (h) head.append(div('initiatives-title', h));
      else head.append(...row.querySelectorAll(':scope > div > *'));
    }
  });

  const track = div('initiatives-track', ...slides);
  const list = div('initiatives-list', track);
  const prev = arrow('prev');
  const next = arrow('next');
  const carousel = div('initiatives-carousel', prev, list, next);
  block.replaceChildren(div('initiatives-content', head, carousel));

  let pos = 0;
  const width = () => (slides[0] ? slides[0].getBoundingClientRect().width : 0);
  const perView = () => {
    const listWidth = list.getBoundingClientRect().width + 1;
    return Math.max(1, Math.floor(listWidth / (width() || 1)));
  };
  const max = () => (width() ? Math.max(0, slides.length - perView()) : slides.length);
  const render = () => {
    if (pos > max()) pos = max();
    track.style.transform = `translateX(${-pos * width()}px)`;
    prev.classList.toggle('is-disabled', pos === 0);
    next.classList.toggle('is-disabled', pos >= max());
  };
  // live react-slick: infinite false, autoplay 2 s — advances to the last position and stays
  const step = (d) => {
    pos = Math.min(max(), Math.max(0, pos + d));
    render();
  };
  const auto = () => {
    const m = max();
    if (m <= 0 || pos >= m) return; // react-slick canGoNext: a non-infinite rail stops at its end
    step(1);
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;
  const start = () => {
    clearInterval(timer);
    timer = reduced ? null : setInterval(auto, AUTOPLAY_MS);
  };
  prev.addEventListener('click', () => {
    step(-1);
    start();
  });
  next.addEventListener('click', () => {
    step(1);
    start();
  });
  window.addEventListener('resize', render);
  render();
  start();
}
