/**
 * pdp-banner — product page banner (live ProductBanner): brand title, tagline, story,
 * social icons and the brand cinemagraph.
 *
 * Schema: stardust/eds-schema/product-good-day.json (section pdp-banner).
 * Decode tier: template-slotted (fixed composition); authored nodes are MOVED into
 * empty slot wrappers (EW1/EW2), classified by content, never by row index.
 *
 * Authoring (one product per page; one cell per row, rows in any order):
 *   - media row:  a link to the cinemagraph .mp4 (root-relative /media/… path), or a
 *                 <picture> when the product has a still instead of a video
 *   - copy row:   <h1> brand name, <h2> tagline, <p> story paragraph(s)
 *   - social row: <ul> one <li> per network: <picture> icon + <a href="https://…">Network</a>
 *                 (the label stays in the link for assistive tech; the icon is what shows)
 *
 * @ew-exempt <a> video source link — the cinemagraph URL is config, rendered as <video>
 */

function wrapNode(node, className, tag = 'div') {
  const w = document.createElement(tag);
  w.className = className;
  w.append(node);
  return w;
}

const isVideoLink = (a) => /\.(mp4|webm)(\?|#|$)/i.test(a.getAttribute('href') || '');

export default function decorate(block) {
  if (block.querySelector(':scope > .pdp-banner-content')) return; // EW9 re-entrant

  const rows = [...block.children];
  const heading = block.querySelector('h1, h2');
  const sub = [...block.querySelectorAll('h1, h2, h3, h4')].find((h) => h !== heading);
  const videoLink = [...block.querySelectorAll('a[href]')].find(isVideoLink);
  const socialList = [...block.querySelectorAll('ul, ol')]
    .find((l) => [...l.querySelectorAll('a[href]')].some((a) => !isVideoLink(a)));

  // a still in place of the cinemagraph: a picture outside the social list
  const still = [...block.querySelectorAll('picture')]
    .find((p) => !(socialList && socialList.contains(p)));

  const content = document.createElement('div');
  content.className = 'pdp-banner-content';
  if (heading) content.append(wrapNode(heading, 'pdp-banner-title'));
  if (sub) content.append(wrapNode(sub, 'pdp-banner-sub'));

  // story: every remaining text paragraph (not the video source, not the social list)
  const story = [...block.querySelectorAll('p')].filter((p) => p.textContent.trim()
    && !p.querySelector('picture, img')
    && !(socialList && socialList.contains(p))
    && !(videoLink && p.contains(videoLink)));
  if (story.length) {
    const text = document.createElement('div');
    text.className = 'pdp-banner-text';
    text.append(...story);
    content.append(text);
  }

  if (socialList) {
    socialList.querySelectorAll('li').forEach((li) => {
      const link = [...li.querySelectorAll('a[href]')].find((a) => !isVideoLink(a));
      const pic = li.querySelector('picture') || li.querySelector('img');
      if (!link) return;
      if (pic && !link.contains(pic)) link.prepend(pic); // the icon is the click target
      link.target = '_blank';
      link.rel = 'noopener';
    });
    content.append(wrapNode(socialList, 'pdp-banner-social'));
  }

  const media = document.createElement('div');
  media.className = 'pdp-banner-media';
  const frame = document.createElement('div');
  media.append(frame);
  if (videoLink) {
    const video = document.createElement('video');
    video.src = videoLink.href;
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
    video.setAttribute('playsinline', '');
    frame.append(video);
    // the authored source link stays in the DOM (hidden) so it stays editable in the workspace
    frame.append(wrapNode(videoLink.closest('p') || videoLink, 'pdp-banner-source'));
  } else if (still) {
    frame.append(still);
  }

  // leftovers: any authored text element no slot consumed degrades to the story column
  const leftovers = rows.flatMap((r) => [...r.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol')])
    .filter((el) => el.textContent.trim() && !el.parentElement.closest('h1, h2, h3, h4, h5, h6, p, ul, ol'));
  if (leftovers.length) {
    let text = content.querySelector('.pdp-banner-text');
    if (!text) {
      text = document.createElement('div');
      text.className = 'pdp-banner-text';
      content.append(text);
    }
    text.append(...leftovers);
  }

  block.replaceChildren(content, media);
}
