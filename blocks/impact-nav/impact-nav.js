/**
 * impact-nav — the Impact sub-navigation (live Navigation_navigation): the visually hidden page
 * title, the fixed #2b2b2b link bar (>= 640px) and the collapsed mobile list with its arrow toggle
 * (< 640px, live Navigation_show / Navigation_up).
 * Section schema: stardust/eds-schema/impact.json § impact-nav (heading + 5 link items).
 * Decode tier: template-slotted — authored nodes are MOVED into empty role slots.
 *
 * Authoring (one cell): the <h1> (rendered screen-reader only, as on the source) and a <ul> of
 * links. The item whose link points at the current page is the active one (first item fallback).
 * @ew-exempt <ul> mobile list — presentational clone of the authored list (EW4), shown < 640px
 */

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

function markActive(list) {
  const items = [...list.querySelectorAll('li')];
  const here = window.location.pathname.replace(/\/$/, '') || '/';
  let active = items.find((li) => {
    const a = li.querySelector('a[href]');
    if (!a) return false;
    let path = '';
    try {
      path = new URL(a.getAttribute('href'), window.location.origin).pathname;
    } catch (e) {
      return false;
    }
    return (path.replace(/\/$/, '') || '/') === here;
  });
  if (!active) [active] = items;
  items.forEach((li) => li.classList.toggle('is-active', li === active));
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3');
  const list = block.querySelector('ul, ol');
  const leftovers = [...block.querySelectorAll(':scope > div > div > *')]
    .filter((n) => n !== heading && n !== list);

  const parts = [];
  if (heading) parts.push(div('impact-nav-title', heading));
  if (list) {
    markActive(list);
    parts.push(div('impact-nav-bar', list));

    // mobile: collapsed list (current item first) + the arrow that opens it
    const clone = stripInstrumentation(list.cloneNode(true));
    const activeLi = clone.querySelector('li.is-active');
    if (activeLi) clone.prepend(activeLi);
    const arrow = document.createElement('span');
    arrow.className = 'impact-nav-arrow';
    arrow.setAttribute('role', 'button');
    arrow.tabIndex = 0;
    arrow.setAttribute('aria-label', 'Toggle impact navigation');
    arrow.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = clone.classList.toggle('is-shown');
      arrow.classList.toggle('is-up', open);
      arrow.setAttribute('aria-expanded', String(open));
    };
    arrow.addEventListener('click', toggle);
    arrow.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
    clone.append(arrow);
    parts.push(div('impact-nav-m', clone));
  }
  if (leftovers.length) parts.push(div('impact-nav-extra', ...leftovers));
  block.replaceChildren(...parts);
}
