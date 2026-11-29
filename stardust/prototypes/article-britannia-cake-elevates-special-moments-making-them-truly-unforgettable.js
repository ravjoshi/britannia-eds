/* news-article page behaviour: mobile share FAB opens the share modal (live: md:hidden overlay);
   copy-link anchors copy the page URL (live: preventDefault + navigator.clipboard + "Copied to Clipboard"). */
(function () {
  var fab = document.querySelector('.article-share-mobile');
  var modal = document.getElementById('article-share-modal');
  function open() { modal.hidden = false; document.body.classList.add('overflow-hidden'); }
  function close() { modal.hidden = true; document.body.classList.remove('overflow-hidden'); }
  if (fab && modal) {
    fab.addEventListener('click', open);
    fab.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    modal.querySelector('.article-share-modal__close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  /* next/image lazy model (live): the placeholder gif stays until the icon is laid out and intersects —
     a display:none variant (sm:hidden / hidden sm:flex) never loads its file. */
  var lazy = document.querySelectorAll('img[data-src]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || en.boundingClientRect.width > 0) {
          en.target.src = en.target.getAttribute('data-src'); en.target.removeAttribute('data-src'); io.unobserve(en.target);
        }
      });
    }, { rootMargin: '200px' });
    lazy.forEach(function (img) { io.observe(img); });
  }
  document.querySelectorAll('[data-copy-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (navigator.clipboard) navigator.clipboard.writeText(a.getAttribute('data-copy-link'));
      var list = a.closest('ul');
      if (list && !list.nextElementSibling) {
        var msg = document.createElement('div');
        msg.className = 'article-copied'; msg.setAttribute('role', 'alert'); msg.textContent = 'Copied to Clipboard';
        list.after(msg);
      }
    });
  });
}());
