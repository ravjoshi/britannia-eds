/**
 * footer — the Britannia footer, template-slotted from the gated canon
 * (stardust/prototypes/canon/footer.html).
 *
 * Authored document /footer (default content, two sections):
 *   1. columns — per link column a title <p> followed by its <ul>; then the contact
 *      paragraphs (tel: / mailto: links), then the "connect" title <p> followed by the
 *      social <ul> (each item an :icon: link)
 *   2. legal — the copyright <p> and the legal-links <ul>
 *
 * Authored nodes are MOVED into the canon slots; the illustration, the yellow shape and
 * the back-to-top control are decorative code.
 * @ew-exempt chrome — fragment document, edited as its own page (never instrumented here)
 */

import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const ICONS = `${window.hlx?.codeBasePath || ''}/icons`;
const SOCIAL_NAMES = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  twitter: 'Twitter',
  instagram: 'Instagram',
  youtube: 'Youtube',
};

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  node.append(...children);
  return node;
}

const isIconList = (ul) => !!ul.querySelector('.icon, img');
const contactLink = (p) => p.querySelector('a[href^="tel:"], a[href^="mailto:"]');

function buildColumns(section) {
  const cols = el('div', { class: 'ftr-cols' });
  const contact = el('div', { class: 'ftr-contact' });
  const columns = [];
  let connect = null;
  // capture the authored sequence before moving anything (EW1)
  const nodes = section ? [...section.querySelectorAll('.default-content-wrapper > *')] : [];
  nodes.forEach((node, i) => {
    const next = nodes[i + 1];
    if (node.tagName === 'P' && contactLink(node)) {
      contact.append(node);
    } else if (node.tagName === 'P' && next && next.tagName === 'UL') {
      if (isIconList(next)) connect = { title: node, list: next };
      else columns.push({ title: node, list: next });
    } else if (node.tagName === 'UL') {
      // consumed with its title
    } else {
      contact.append(node); // leftovers degrade to visible default styling
    }
  });
  columns.forEach(({ title, list }, i) => {
    const last = i === columns.length - 1 && columns.length > 2;
    const cls = last ? 'ftr-col ftr-col-set ftr-col-contact' : 'ftr-col ftr-col-half';
    cols.append(el('div', { class: cls }, title, list));
  });
  if (connect) {
    connect.list.classList.add('ftr-social');
    connect.list.querySelectorAll('img[data-icon-name]').forEach((img) => {
      img.alt = SOCIAL_NAMES[img.dataset.iconName] || img.dataset.iconName;
      img.width = 40;
      img.height = 40;
    });
    contact.append(el('div', { class: 'ftr-connect' }, connect.title, connect.list));
  }
  cols.append(contact);
  return cols;
}

function buildCopyright(section) {
  const inner = el('div', { class: 'site-copyright-in' });
  if (section) {
    const nodes = [...section.querySelectorAll('.default-content-wrapper > *')];
    const text = el('div', { class: 'site-copyright-text' });
    const links = el('div', { class: 'site-copyright-links' });
    nodes.forEach((node) => (node.tagName === 'UL' ? links : text).append(node));
    inner.append(text, links);
  }
  return el('div', { class: 'site-copyright' }, inner);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const [colsSec, legalSec] = fragment.querySelectorAll(':scope > .section');

  const illus = el('div', { class: 'ftr-illus' }, el('img', {
    src: `${ICONS}/little-heart-duo.webp`, alt: '', width: 384, height: 303, loading: 'lazy',
  }));
  const small = el('span', { class: 'ftr-top-small' });
  small.textContent = 'back to';
  const big = el('span', { class: 'ftr-top-big' });
  big.textContent = 'Top';
  const top = el(
    'button',
    { class: 'ftr-top', type: 'button' },
    el('img', { src: `${ICONS}/back-to-top-bg.svg`, alt: 'Back to top' }),
    small,
    big,
  );
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const site = el(
    'div',
    { class: 'site-footer' },
    illus,
    el('div', { class: 'ftr-shape' }, top),
    el('div', { class: 'ftr-main' }, buildColumns(colsSec)),
  );
  block.replaceChildren(site, buildCopyright(legalSec));
}
