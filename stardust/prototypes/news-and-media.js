// news-listing (news-and-media): client behaviour of the live Tabs listing, rebuilt over the authored cards.
// Live: tabs (Media coverage / Blogs; <select name=tabfilter> below 768px) + in-listing search (title contains,
// case-insensitive) + "Load More Items.." (8 per page) — all served by the Strapi /admin/api articles endpoint
// (stardust/dynamic-features.md #3). Here: the authored items are filtered client-side; Load More has no
// further authored page, so it is inert (no backend connected). Default state = live default (Media coverage, empty search).
document.querySelectorAll('[data-nm-listing]').forEach((root) => {
  const tabs = [...root.querySelectorAll('.nm-tabs__item')];
  const select = root.querySelector('.nm-select');
  const input = root.querySelector('.nm-tabs__input');
  const cards = [...root.querySelectorAll('.nm-card')];
  const empty = root.querySelector('.nm-grid__empty');
  let current = 'media-coverage';

  const apply = () => {
    const q = (input?.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const title = card.querySelector('.nm-card__title')?.textContent.toLowerCase() || '';
      const ok = card.dataset.type === current && (!q || title.includes(q));
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
  };

  const activate = (type) => {
    current = type;
    tabs.forEach((t) => {
      const on = t.dataset.tab === type;
      t.classList.toggle('nm-tabs__item--active', on);
      t.setAttribute('aria-selected', String(on));
    });
    if (select) select.value = type;
    apply();
  };

  tabs.forEach((t) => t.addEventListener('click', (e) => { e.preventDefault(); activate(t.dataset.tab); }));
  select?.addEventListener('change', () => activate(select.value));
  input?.addEventListener('input', apply);
  root.querySelector('.nm-more__btn')?.addEventListener('click', (e) => e.preventDefault());
});

// next/image lazy loading, as the live renders the tab icons: a 1x1 gif placeholder swapped for the real file
// once the image intersects the viewport (the tab nav is display:none below 768px, so there it never loads).
(() => {
  const imgs = document.querySelectorAll('img[data-lazy-src]');
  const swap = (img) => { img.src = img.dataset.lazySrc; img.removeAttribute('data-lazy-src'); };
  if (!('IntersectionObserver' in window)) { imgs.forEach(swap); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { swap(e.target); io.unobserve(e.target); }
  }), { rootMargin: '200px' });
  imgs.forEach((img) => io.observe(img));
})();
