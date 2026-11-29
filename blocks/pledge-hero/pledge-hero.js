/**
 * pledge-hero — the "do not litter" (Earth Day) hero (live EarthDay container1): pocket
 * illustration left, Britannia logo + "achieves 2 years of / PLASTIC NEUTRALITY" + the looping
 * "Every pocket" lottie + the "Join the Mission" button right; stacked (column-reverse) <= 768px.
 *
 * Schema: stardust/eds-schema/do-not-litter.json § pledge-hero (3 body: support x2, button label).
 * Decode tier: template-slotted (fixed composition); authored nodes are MOVED by role (EW1).
 *
 * Authoring (one row, one cell; flattened content decodes the same way):
 *   - the support line: one paragraph, `<em>achieves 2 years of</em><br><strong>PLASTIC
 *     NEUTRALITY</strong>` (em = the 18px Raleway line, strong = the 24px Raleway-Bold line)
 *   - the button label: the next paragraph ("Join the Mission"), plain text as on live (a
 *     <button> there, no href); the button smooth-scrolls to the pledge block (#container2)
 *   - any other paragraph joins the support block (leftovers pass)
 *
 * Decorative art (pocket illustrations, logo, button shape, banner) and the lottie are code
 * assets in this folder (live: site-static /images/*.svg with alt="", multi-MB composites).
 * The lottie runtime (lottie-web 5.12.2, the live build's version) is lottie.min.js here; the
 * pledge block loads the same file.
 */

const LOTTIE_LIB = 'lottie.min.js';

const base = () => (window.hlx && window.hlx.codeBasePath) || '';

function slot(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function art(className, file) {
  const img = document.createElement('img');
  img.className = className;
  img.src = `${base()}/blocks/pledge-hero/${file}`;
  img.alt = '';
  img.loading = 'eager';
  return img;
}

// every authored element of every cell (wrapTextNodes' single-<p> fold expanded)
function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    out.push(...cell.children);
  });
  return out;
}

/**
 * lottie-web, loaded once per page: the pledge block requests the same src, and the script
 * element is shared through the data-pledge-lottie marker (no cross-block import).
 */
function loadLottie() {
  if (window.lottie) return Promise.resolve(window.lottie);
  let s = document.head.querySelector('script[data-pledge-lottie]');
  if (!s) {
    s = document.createElement('script');
    s.src = `${base()}/blocks/pledge-hero/${LOTTIE_LIB}`;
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

/**
 * react-lottie-shaped mount: div[role=button][aria-label=animation] with px size, click
 * toggles pause/play.
 */
function lottieMount(width, height) {
  const el = slot('pledge-lottie');
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', 'animation');
  el.tabIndex = 0;
  el.style.width = `${width}px`;
  el.style.height = `${height}px`;
  return el;
}

async function playLottie(el, json, { loop, autoplay, aspect } = {}) {
  try {
    const [lottie, data] = await Promise.all([
      loadLottie(),
      fetch(json).then((r) => r.json()),
    ]);
    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: !!loop,
      autoplay: !!autoplay,
      animationData: data,
      rendererSettings: aspect ? { preserveAspectRatio: aspect } : {},
    });
    el.addEventListener('click', () => {
      if (anim.isPaused) anim.play();
      else anim.pause();
    });
    return anim;
  } catch (e) {
    return null;
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pledge-hero-right')) return; // EW9: already decorated

  const nodes = collectNodes(block);
  const left = slot('pledge-hero-left');
  left.append(
    art('pledge-hero-pocket pledge-web', 'pocket.svg'),
    art('pledge-hero-pocket pledge-mobile', 'pocket-mobile.svg'),
  );

  const right = slot('pledge-hero-right');
  const inner = slot('pledge-hero-inner');
  right.append(inner);
  const support = slot('pledge-hero-support');
  const btnwrap = slot('pledge-hero-btnwrap');
  const btn = slot('pledge-anim-btn');
  const btntext = slot('pledge-hero-btntext');
  btn.append(art('pledge-hero-btnimg', 'join-mission-btn.svg'), btntext);
  btnwrap.append(btn);

  nodes.forEach((node, i) => {
    const isLabel = node.matches('p') && !node.querySelector('picture, img');
    if (i > 0 && isLabel && !btntext.firstChild) btntext.append(node);
    else support.append(node);
  });

  const lotties = [[330, 343, 'pledge-web'], [207, 205, 'pledge-mobile']].map(([w, h, cls]) => {
    const wrap = slot(`${cls} pledge-hero-anim`);
    const mount = lottieMount(w, h);
    wrap.append(mount);
    return [wrap, mount];
  });

  inner.append(art('pledge-hero-logo', 'brit-logo.svg'), support, ...lotties.map(([w]) => w), btnwrap);
  block.replaceChildren(left, right);

  // Join the Mission: live onClick scrollIntoView(#container2)
  btn.setAttribute('role', 'button');
  btn.tabIndex = 0;
  const go = (e) => {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    const target = document.getElementById('container2');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };
  btn.addEventListener('click', go);
  btn.addEventListener('keydown', go);

  // "Every pocket Vector" — loop + autoplay as live (captureState restoreAtDelivery)
  const json = `${base()}/blocks/pledge-hero/pocket-lottie.json`;
  // both breakpoint copies mount, as on live / the prototype (one is display:none)
  lotties.forEach(([, mount]) => playLottie(mount, json, { loop: true, autoplay: true }));
}
