/**
 * blog-more — the cream band closing every blog post: "Britannia Picks" (product cards with
 * claim chips and a shop link, + a related-products CTA) beside "More to Munch On"
 * (numbered related posts, + a view-all CTA). Prototype: div.blog-more.
 * Schema: stardust/eds-schema/blogs-is-cheese-gluten-free.json (blog-more sits outside the
 * prototype's <section>s; units: blog-pick-card ×2, blog-munch-item ×5 —
 * stardust/replica/progress.json types.blogs-is-cheese-gluten-free.units).
 * Decode tier: reconstructive — rows are classified by content, never by index.
 *
 * Authoring (container: one row per unit, in order):
 *   <h2> row                 — opens a group (column)
 *   picture | h3, chip <p>s (an icon <picture> + label each; a label alone = iconless chip),
 *                            shop-link <p>
 *                            — a product card (a group with cards renders as "picks")
 *   <h3><a href=post>…</a></h3>
 *                            — a related post (a group of these renders as the numbered list)
 *   <p><strong><a>…</a></strong></p>
 *                            — the group's CTA (button)
 * The 01–05 numbers are generated from the item order (presentation, not content).
 */

const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');

function div(className, ...nodes) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...nodes);
  return d;
}

/** the authored elements of a row, cell by cell (moved later, never copied) */
function rowNodes(row) {
  const out = [];
  [...row.children].forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): bare text in a cell — move the text nodes into a <p>
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

/** a claim label is its own box beside the icon (live: <img> + <span>) */
function wrapLabel(p) {
  const label = [...p.childNodes]
    .filter((c) => c.nodeType === Node.TEXT_NODE && c.textContent.trim());
  if (!label.length) return;
  const span = document.createElement('span');
  label[0].before(span);
  span.append(...label);
}

function buildCard(nodes) {
  const media = div('pc-media');
  const info = div('pc-info');
  const shop = div('pc-shop');
  const rest = [];
  nodes.forEach((n) => {
    if (n.matches('h2, h3, h4, h5, h6')) info.prepend(div('pc-name', n));
    else if (n.matches('picture, img') || (n.matches('p') && isMedia(n) && !n.textContent.trim())) {
      if (!media.children.length) media.append(n);
      else rest.push(n);
    } else if (n.matches('p') && n.querySelector('a') && !isMedia(n)) {
      const a = n.querySelector('a');
      if (/^https?:/.test(a.getAttribute('href') || '') && !a.href.startsWith(window.location.origin)) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      shop.append(n);
    } else if (n.matches('p') && isMedia(n)) {
      wrapLabel(n);
      info.append(div('pc-chip', n));
    } else if (n.matches('p') && !n.querySelector('a') && n.textContent.trim()) {
      // a claim without its icon (live: an empty icon box keeps the label's indent)
      const blank = document.createElement('span');
      blank.className = 'pc-blank';
      n.prepend(blank);
      wrapLabel(n);
      info.append(div('pc-chip', n));
    } else rest.push(n);
  });
  const body = div('pc-body', info);
  rest.forEach((n) => info.append(n));
  if (shop.children.length) body.append(shop);
  return div('pick-card', div('pc-row', media, body));
}

/** a related post: card-as-link (EW6) — the authored inner anchor is read, then unwrapped */
function buildMunch(heading, i) {
  const num = document.createElement('span');
  num.textContent = String(i + 1).padStart(2, '0');
  const numBox = div('mi-num', num);
  numBox.setAttribute('aria-hidden', 'true');
  const link = heading.querySelector('a[href]');
  if (!link) return div('munch-item', numBox, div('mi-link', heading));
  const card = document.createElement('a');
  card.className = 'munch-item';
  card.href = link.getAttribute('href');
  link.replaceWith(...link.childNodes);
  card.append(numBox, div('mi-link', heading));
  return card;
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .bm-in')) return; // EW9 re-entrant

  const groups = [];
  let current = null;
  const open = (title) => {
    current = {
      title, cards: [], items: [], ctas: [], rest: [],
    };
    groups.push(current);
  };

  [...block.children].forEach((row) => {
    const nodes = rowNodes(row);
    if (!nodes.length) return;
    const h2 = nodes.find((n) => n.matches('h2'));
    if (h2 && nodes.length === 1) {
      open(h2);
      return;
    }
    if (!current) open(null);
    const h3 = nodes.find((n) => n.matches('h3, h4'));
    const media = nodes.some(isMedia);
    if (h3 && media) current.cards.push(buildCard(nodes));
    else if (h3) {
      nodes.forEach((n) => {
        if (n.matches('h3, h4')) current.items.push(n);
        else current.rest.push(n);
      });
    } else {
      nodes.forEach((n) => {
        if (n.matches('p') && n.querySelector('a') && !isMedia(n)) current.ctas.push(n);
        else if (n.matches('h2')) open(n);
        else current.rest.push(n);
      });
    }
  });

  const row = div('bm-row');
  groups.forEach((g) => {
    const picks = g.cards.length > 0;
    const top = div(picks ? 'bm-picks-top' : 'bm-munch-top');
    if (g.title) top.append(div('bm-title', g.title));
    const list = div(picks ? 'bm-picks-list' : 'bm-munch-list', ...g.cards);
    g.items.forEach((h, i) => list.append(buildMunch(h, i)));
    g.rest.forEach((n) => list.append(n)); // leftovers stay visible
    top.append(list);
    const col = div(picks ? 'bm-picks' : 'bm-munch', top);
    if (g.ctas.length) col.append(div('bm-cta', ...g.ctas));
    row.append(col);
  });

  block.replaceChildren(div('bm-in', row));
}
