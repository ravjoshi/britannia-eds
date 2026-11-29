/**
 * careers-values — "WE MAKE TI)NGS HAPPEN" (live Career_ourValues): centred display title with the
 * red "TI)NGS" run, the copy paragraphs, the brand film (muted, controls; autoplays once
 * on screen after page load — deferred because the film is 62 MB) and the closing
 * paragraph (the source opens it with a line break — rendered as a one-line top offset).
 * Section schema: stardust/eds-schema/careers.json § careers-values.
 * Decode tier: template-slotted.
 *
 * Authoring (one cell): the <h2> (red run in <strong>, the semibold "i" in <em> inside it), the
 * copy paragraphs, a paragraph holding only the link to the .mp4 film, then the closing paragraph.
 *
 * @ew-exempt video link — the .mp4 link paragraph is configuration, rendered as the <video>
 */

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

const isVideoPara = (p) => {
  const a = p.querySelector('a[href]');
  return !!a && /\.mp4(\?|#|$)/i.test(a.getAttribute('href')) && p.textContent.trim() === a.textContent.trim();
};

function buildVideo(href) {
  const video = document.createElement('video');
  video.width = 740;
  video.height = 460;
  video.controls = true;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  // the film is 62 MB: fetch only its metadata (first frame) up front and start the live
  // autoplay once the page has loaded and the player is on screen
  video.preload = 'metadata';
  const source = document.createElement('source');
  source.src = href;
  source.type = 'video/mp4';
  video.append(source);
  return video;
}

function autoplayWhenVisible(video) {
  const start = () => {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      video.play().catch(() => {});
    });
    io.observe(video);
  };
  const later = () => setTimeout(start, 4000);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

export default function decorate(block) {
  block.id = block.id || 'our-values';
  const heading = block.querySelector('h1, h2, h3');
  const paras = [...block.querySelectorAll('p')];
  const parts = [];
  if (heading) parts.push(div('careers-values-title', heading));

  const desc = div('careers-values-desc');
  let tail = null;
  paras.forEach((p) => {
    if (isVideoPara(p)) {
      const { href } = p.querySelector('a');
      const video = buildVideo(href);
      desc.append(div('careers-values-embed', video));
      autoplayWhenVisible(video);
      p.remove();
      tail = div('careers-values-tail');
      desc.append(tail);
      return;
    }
    (tail || desc).append(p);
  });
  parts.push(desc);
  block.replaceChildren(...parts);
}
