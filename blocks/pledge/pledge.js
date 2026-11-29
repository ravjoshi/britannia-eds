/**
 * pledge — the "TODAY I TAKE A PLEDGE" section (live EarthDay container2): pledge copy and the
 * "Take the Pledge" button left; the 8-tile pledge counter, "have pledged till now" and the
 * dustbin lottie right; stacked <= 768px. The block carries id="container2" (the hero's
 * "Join the Mission" scroll target, as on live).
 *
 * Schema: stardust/eds-schema/do-not-litter.json § pledge (heading, body, heading "Take the
 * Pledge", 8 counter digits, body). Decode tier: template-slotted; authored nodes MOVED by role.
 *
 * Authoring (one row, two cells; a single flattened cell decodes the same way):
 *   cell 1: <h1> title, body paragraph(s), <h4> pledge button label
 *   cell 2: the count as one paragraph of digits (`00024237`), the caption paragraph
 * Classification: the first heading = title; a heading after it = button label; a paragraph of
 * digits only = the counter (split into digit tiles inside the same <p>, presentation only);
 * paragraphs after the counter = caption; any other element = body (leftovers keep order).
 *
 * dynamic-features.md #12 (pledge-counter, interim): the count is a content snapshot; "Take the
 * Pledge" sends nothing and reports "no backend connected" (status text is generated UI, not
 * authored). The dustbin lottie plays once on load and rests closed (live re-render play()).
 */

const TILE_PATH = 'M3.86649 28.6029C4.80362 19.1046 5.74676 9.58823 6.05913 -5.60232e-05C14.8477 0.368727 23.7024 0.566596 32.485 0.944374C32.7253 0.953369 33.338 0.917396 33.6864 1.34914C33.9748 1.69994 33.9507 2.68934 33.9808 2.89622C34.3052 5.34276 34.3172 7.85227 34.3352 10.3438C34.4433 23.458 34.8999 36.5632 35.3564 49.6594C35.5727 55.8207 35.7829 61.982 35.9992 68.1433C35.9692 67.3068 14.3969 68.1883 12.2583 68.1433C10.9307 68.1073 2.2205 66.2725 0.0518878 64.9412C-0.0322148 64.8873 1.54769 51.971 1.7219 50.226C2.43677 43.0213 3.14562 35.8166 3.86048 28.6119L3.86649 28.6029Z';
const SVG_NS = 'http://www.w3.org/2000/svg';
const HEADINGS = 'h1, h2, h3, h4, h5, h6';

const base = () => (window.hlx && window.hlx.codeBasePath) || '';

function slot(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    out.push(...cell.children);
  });
  return out;
}

function tile(fill) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '36');
  svg.setAttribute('height', '69');
  svg.setAttribute('viewBox', '0 0 36 69');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('fill-rule', 'evenodd');
  path.setAttribute('clip-rule', 'evenodd');
  path.setAttribute('d', TILE_PATH);
  path.setAttribute('fill', fill);
  svg.append(path);
  return svg;
}

/**
 * Split the authored count paragraph's text into digit tiles, in place (the <p> keeps its
 * identity and editor index; each text character moves into its own span — presentation only).
 */
function tiles(p) {
  const textNodes = [];
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const chars = textNodes.flatMap((t) => [...t.data].filter((c) => /\d/.test(c)));
  p.replaceChildren();
  chars.forEach((c, i) => {
    const d = slot('pledge-digit', 'span');
    const ch = document.createElement('span');
    ch.textContent = c;
    d.append(tile(i === chars.length - 1 ? '#0E8550' : '#315F95'), ch);
    p.append(d);
  });
}

function loadLottie() {
  if (window.lottie) return Promise.resolve(window.lottie);
  let s = document.head.querySelector('script[data-pledge-lottie]');
  if (!s) {
    s = document.createElement('script');
    s.src = `${base()}/blocks/pledge-hero/lottie.min.js`;
    s.dataset.pledgeLottie = 'loading';
    s.addEventListener('load', () => { s.dataset.pledgeLottie = 'loaded'; });
    document.head.append(s);
  }
  return new Promise((resolve, reject) => {
    if (window.lottie) {
      resolve(window.lottie);
      return;
    }
    s.addEventListener('load', () => resolve(window.lottie));
    s.addEventListener('error', reject);
  });
}

async function dustbin(el) {
  try {
    const [lottie, data] = await Promise.all([
      loadLottie(),
      fetch(`${base()}/blocks/pledge/dustbin-lottie.json`).then((r) => r.json()),
    ]);
    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: false,
      autoplay: true,
      animationData: data,
      rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
    });
    el.addEventListener('click', () => {
      if (anim.isPaused) anim.play();
      else anim.pause();
    });
  } catch (e) {
    // the dustbin stays an empty 330x516 frame
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pledge-left')) return; // EW9: already decorated
  block.id = 'container2';

  const nodes = collectNodes(block);
  const title = slot('pledge-title');
  const body = slot('pledge-body');
  const btn = slot('pledge-btn');
  const btnLabel = slot('pledge-btn-label');
  const counter = slot('pledge-counter');
  const counted = slot('pledge-counted');

  nodes.forEach((node) => {
    const isHeading = node.matches(HEADINGS);
    const isCount = node.matches('p') && /^\s*\d[\d\s,]*$/.test(node.textContent);
    if (isHeading && !title.firstChild) title.append(node);
    else if (isHeading && !btnLabel.firstChild) btnLabel.append(node);
    else if (isCount && !counter.firstChild) counter.append(node);
    else if (counter.firstChild) counted.append(node);
    else body.append(node);
  });

  const countP = counter.querySelector('p');
  if (countP) tiles(countP);

  const btnImg = document.createElement('img');
  btnImg.src = `${base()}/blocks/pledge/pledge-btn.svg`;
  btnImg.alt = '';
  btn.setAttribute('role', 'button');
  btn.tabIndex = 0;
  btn.dataset.pledgeSubmission = 'disabled';
  btn.append(btnImg, btnLabel);
  const status = slot('pledge-status', 'p');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  const text = slot('pledge-text');
  text.append(title, body, btn, status);
  const left = slot('pledge-left');
  left.append(text);

  const dust = slot('pledge-dustbin');
  const mount = slot('pledge-lottie');
  mount.setAttribute('role', 'button');
  mount.setAttribute('aria-label', 'animation');
  mount.tabIndex = 0;
  mount.style.width = '330px';
  mount.style.height = '516px';
  dust.append(mount);
  const col = document.createElement('div');
  col.append(counter, counted, dust);
  const right = slot('pledge-right');
  right.append(col);

  block.replaceChildren(left, right);

  // interim (#12): no request; tell the visitor the counter has no backend yet
  const report = (e) => {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    status.textContent = 'Pledge counting is not available: no backend connected.';
  };
  btn.addEventListener('click', report);
  btn.addEventListener('keydown', report);

  dustbin(mount);
}
