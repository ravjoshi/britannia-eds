/**
 * news-article — the /article/* news page: red banner (title + deck), the 25/50/25 content row
 * with the cream rich-text card and the "Share this page" panel, plus the mobile share FAB that
 * opens the share modal (prototype: article-banner, article-content, article-share,
 * article-share-mobile / article-share-modal; live Article_* + SocialShare_* modules).
 * Schema: stardust/eds-schema/article-britannia-cake-elevates-special-moments-making-them-
 *   truly-unforgettable.json
 * → sections[news-article].
 * Decode tier: template-slotted — authored nodes are MOVED into empty slots by role.
 *
 * Authoring (rows; classified by content, never by index):
 *   row with the h1 — the article title (the page's <h1>) + the deck paragraph(s)
 *   rich-text row(s) — the article body (paragraphs, pictures, links, lists) as authored
 *   last row holding only a heading — the share panel title ("Share this page")
 * The share targets (Facebook, Twitter, LinkedIn, WhatsApp, copy link) are built in code from the
 * page URL; their icons are block code assets. The modal heading is a presentational clone (EW4).
 */

const ICONS = `${window.hlx?.codeBasePath || ''}/blocks/news-article/icons`;

const SHARES = [
  {
    id: 'facebook', alt: 'Facebook', label: 'Facebook', url: (u) => `https://www.facebook.com/sharer.php?u=${u}`,
  },
  {
    id: 'twitter', alt: 'Twitter', label: 'Twitter', url: (u) => `https://twitter.com/intent/tweet?url=${u}`,
  },
  {
    id: 'linkedin', alt: 'Linkedin', label: 'Linkedin', url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  {
    id: 'whatsapp', alt: 'WhatsApp', label: 'WhatsApp', url: (u) => `https://api.whatsapp.com/send?text=${u}`,
  },
];

function slot(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

function icon(id, alt, eager = true) {
  const span = document.createElement('span');
  span.className = 'na-share-icon';
  const img = document.createElement('img');
  img.src = `${ICONS}/${id}.svg`;
  img.alt = alt;
  img.width = 20;
  img.height = 20;
  if (!eager) img.loading = 'lazy';
  span.append(img);
  return span;
}

function copyLink(a, pageUrl) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    if (navigator.clipboard) navigator.clipboard.writeText(pageUrl).catch(() => {});
    const list = a.closest('ul');
    if (list && !list.nextElementSibling) {
      const msg = document.createElement('div');
      msg.className = 'na-copied';
      msg.setAttribute('role', 'alert');
      msg.textContent = 'Copied to Clipboard';
      list.after(msg);
    }
  });
}

/* sidebar list: 3 networks, the WhatsApp pair (sm:hidden / hidden sm:flex as on live), copy link */
function sidebarList(pageUrl) {
  const ul = document.createElement('ul');
  ul.className = 'na-social';
  const add = (share, cls) => {
    const li = document.createElement('li');
    if (cls) li.className = cls;
    const a = document.createElement('a');
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.href = share.url(pageUrl);
    a.append(icon(share.id, share.alt, !cls));
    li.append(a);
    ul.append(li);
  };
  SHARES.slice(0, 3).forEach((s) => add(s));
  add(SHARES[3], 'na-sm-hidden');
  add(SHARES[3], 'na-sm-flex');
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = `${window.location.pathname}#`;
  a.append(icon('link', 'Copy Link'));
  copyLink(a, pageUrl);
  li.append(a);
  ul.append(li);
  return ul;
}

function modalList(pageUrl) {
  const ul = document.createElement('ul');
  ul.className = 'na-social na-social-modal';
  const item = (href, id, alt, labelNodes, external) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = href;
    if (external) {
      a.target = '_blank';
      a.rel = 'noreferrer';
    }
    const label = document.createElement('span');
    label.className = 'na-underline';
    label.append(...labelNodes);
    a.append(icon(id, alt, false), label);
    li.append(a);
    ul.append(li);
    return a;
  };
  SHARES.forEach((s) => {
    const strong = document.createElement('strong');
    strong.textContent = s.label;
    item(s.url(pageUrl), s.id, s.alt, ['Share On ', strong], true);
  });
  copyLink(item('#', 'link', 'Copy Link', ['Copy Link'], false), pageUrl);
  return ul;
}

function buildModal(titleSource, pageUrl) {
  const modal = document.createElement('div');
  modal.className = 'na-modal';
  modal.id = 'article-share-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Share this page');
  modal.hidden = true;
  const box = slot('na-modal-box');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'na-modal-close';
  close.setAttribute('aria-label', 'Close');
  close.textContent = '×';
  const heading = slot('na-modal-heading');
  if (titleSource) heading.append(stripInstrumentation(titleSource.cloneNode(true)));
  else heading.textContent = 'Share this page';
  box.append(close, heading, modalList(pageUrl));
  modal.append(box);

  const fab = document.createElement('div');
  fab.className = 'na-fab';
  fab.setAttribute('role', 'button');
  fab.tabIndex = 0;
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-controls', modal.id);
  const fabImg = document.createElement('img');
  fabImg.src = `${ICONS}/share-2.svg`;
  fabImg.alt = 'share this papge';
  fabImg.width = 18;
  fabImg.height = 20;
  fab.append(fabImg);

  const open = () => {
    modal.hidden = false;
    document.body.classList.add('overflow-hidden');
  };
  const shut = () => {
    modal.hidden = true;
    document.body.classList.remove('overflow-hidden');
  };
  fab.addEventListener('click', open);
  fab.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) shut();
  });
  close.addEventListener('click', shut);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) shut();
  });
  return [fab, modal];
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .na-banner')) return; // EW9 re-entrant

  const rows = [...block.children];
  const cellsOf = (row) => [...row.children];
  const nodesOf = (row) => cellsOf(row).flatMap((c) => [...c.childNodes])
    .filter((n) => n.nodeType === Node.ELEMENT_NODE || n.textContent.trim());

  const titleRow = rows.find((r) => r.querySelector('h1')) || rows[0];
  const last = rows[rows.length - 1];
  const lastEls = last && last !== titleRow ? nodesOf(last) : [];
  const shareRow = lastEls.length === 1 && lastEls[0].matches?.('h2, h3, h4, h5, h6') ? last : null;

  // banner: title + deck (MOVED)
  const title = slot('na-title');
  const desc = slot('na-desc');
  if (titleRow) {
    nodesOf(titleRow).forEach((n) => {
      if (n.nodeType === Node.ELEMENT_NODE && n.matches('h1, h2') && !title.children.length) title.append(n);
      else desc.append(n);
    });
  }
  const banner = slot('na-banner', title);
  if (desc.childNodes.length) banner.append(desc);

  // body: every other row's content, in order (MOVED)
  const body = slot('na-body');
  rows.filter((r) => r !== titleRow && r !== shareRow).forEach((r) => body.append(...nodesOf(r)));
  const divider = document.createElement('hr');
  divider.className = 'na-divider';

  // share panel
  const pageUrl = `${window.location.origin}${window.location.pathname}`;
  const shareTitle = slot('na-share-title');
  const shareHeading = shareRow ? lastEls[0] : null;
  if (shareHeading) shareTitle.append(shareHeading);
  else shareTitle.textContent = 'Share this page';
  const share = slot('na-share', shareTitle, slot('na-share-icons', sidebarList(pageUrl)));

  const content = slot(
    'na-content',
    slot('na-left'),
    slot('na-middle', body, divider),
    slot('na-right', share),
  );

  block.replaceChildren(banner, content, ...buildModal(shareHeading, pageUrl));
}
