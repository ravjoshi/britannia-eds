/**
 * pdp-tales — "<Brand> - Tales" (live BrandCampaigns): a slide rail of campaign video cards
 * (thumbnail + play icon + caption); a card opens its video in a modal player.
 *
 * Schema: stardust/eds-schema/product-good-day.json (section pdp-tales).
 * Decode tier: reconstructive (repeat group — one row per campaign video).
 * The section title is default content above the block; the tilted biscuits and the yellow
 * wave are decorative code assets of the block.
 *
 * Authoring — one row per video, cells classified by content:
 *   <picture> thumbnail | <p> caption | <a href="https://youtu.be/…">video URL</a>
 *   (caption and link may share one cell)
 *
 * @ew-exempt <a> video source link (any cell) — player URL, config, opened in the modal
 */

const asset = (file) => `${(window.hlx && window.hlx.codeBasePath) || ''}/blocks/pdp-tales/${file}`;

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

function img(src, className, width, height) {
  const i = el('img', className, {
    src, alt: '', width: String(width), height: String(height), loading: 'lazy',
  });
  return i;
}

/** youtu.be / watch?v= / embed URLs → an embeddable player URL (else the URL itself) */
function embedUrl(href) {
  try {
    const u = new URL(href, window.location.href);
    let id = '';
    if (/youtu\.be$/.test(u.hostname)) id = u.pathname.slice(1);
    else if (/youtube(-nocookie)?\.com$/.test(u.hostname.replace(/^www\./, ''))) {
      id = u.searchParams.get('v') || (u.pathname.match(/\/(embed|shorts)\/([^/?#]+)/) || [])[2] || '';
    }
    if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    return u.href;
  } catch {
    return href;
  }
}

const isVideoLink = (a) => /youtu\.?be|vimeo\.com|\.mp4(\?|$)/i.test(a.getAttribute('href') || '');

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

function openPlayer(block, href) {
  const overlay = el('div', 'pdp-tales-modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Video player' });
  const box = el('div', 'pdp-tales-modal-content');
  const close = el('button', 'pdp-tales-modal-close', { type: 'button', 'aria-label': 'Close' });
  const frame = el('iframe', 'pdp-tales-video', {
    src: embedUrl(href),
    allow: 'autoplay; encrypted-media; picture-in-picture',
    allowfullscreen: '',
    title: 'Video player',
  });
  box.append(close, frame);
  overlay.append(box);
  const dismiss = () => {
    overlay.remove();
    document.removeEventListener('keydown', onKey); // eslint-disable-line no-use-before-define
  };
  function onKey(e) {
    if (e.key === 'Escape') dismiss();
  }
  close.addEventListener('click', dismiss);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) dismiss();
  });
  document.addEventListener('keydown', onKey);
  block.append(overlay);
  close.focus();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pdp-tales-rail')) return; // EW9 re-entrant

  const rows = [...block.children];
  const slides = [];
  rows.forEach((row) => {
    const pic = row.querySelector('picture, img');
    const link = [...row.querySelectorAll('a[href]')].find(isVideoLink);
    const texts = [...row.querySelectorAll('p, h2, h3, h4, h5, h6')]
      .filter((p) => p.textContent.trim() && !p.querySelector('picture, img') && !(link && p.contains(link)));
    if (!pic && !texts.length) return;

    const card = el('div', 'pdp-tale');
    const thumb = el('div', 'pdp-tale-thumb');
    const play = el('span', 'pdp-tale-play');
    play.append(img(asset('play-icon.webp'), '', 60, 60));
    thumb.append(play);
    if (pic) thumb.append(wrapNode(pic, 'pdp-tale-media', 'span'));
    card.append(thumb);
    if (texts.length) {
      const desc = el('div', 'pdp-tale-desc');
      desc.append(...texts);
      card.append(desc);
    }
    if (link) {
      // the authored source link stays in the DOM (hidden), the thumbnail plays it
      card.append(wrapNode(link.closest('p') || link, 'pdp-tale-source'));
      thumb.setAttribute('role', 'button');
      thumb.setAttribute('tabindex', '0');
      thumb.setAttribute('aria-label', 'Play video');
      const { href } = link;
      thumb.addEventListener('click', () => openPlayer(block, href));
      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPlayer(block, href);
        }
      });
    }
    slides.push(wrapNode(card, 'carousel-slide'));
  });

  const biscuits = [1, 2, 3, 4].map((n) => {
    const s = el('span', `pdp-tales-biscuit pdp-tales-biscuit-${n}`, { 'aria-hidden': 'true' });
    s.append(img(asset('biscuit-tilted.webp'), '', 206, 189));
    return s;
  });

  const rail = el('div', 'pdp-tales-rail');
  const carousel = el('div', 'carousel pdp-tales-carousel');
  rail.append(carousel);
  const ctl = slideCarousel(carousel, slides);
  block.replaceChildren(...biscuits, rail);
  ctl.render(false);
}
