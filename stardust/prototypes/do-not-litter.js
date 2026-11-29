// pledge archetype (do-not-litter). Mirrors the live EarthDay page behaviour:
// - lottie-web 5.12.2 (the live build's version, svg renderer as react-lottie uses) plays the two harvested
//   animations: "Every pocket Vector" (loop + autoplay) in the hero, "Final Dustbin lottie" (no loop) beside the
//   counter. Live passes autoplay:false, but react-lottie calls play() on every re-render and the counter
//   fetch re-renders the page, so the lid closes once on load and rests on the last frame (observed in the
//   gate captures) — reproduced here as a single autoplay pass.
// - "Join the Mission" smooth-scrolls to #container2 (live onClick scrollIntoView).
// - "Take the Pledge" increments a counter backend (/admin/api//saveearth) behind invisible reCAPTCHA on
//   live. Interim (stardust/dynamic-features.md #12): the count is a content snapshot, no request is sent,
//   the button reports "no backend connected". Nothing is submitted anywhere.
(function () {
  const anims = [];
  function load(el) {
    if (!window.lottie) return;
    const autoplay = el.dataset.autoplay === 'true';
    fetch(el.dataset.lottie).then((r) => r.json()).then((data) => {
      const anim = window.lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: el.dataset.loop === 'true',
        autoplay,
        animationData: data,
        rendererSettings: el.dataset.aspect ? { preserveAspectRatio: el.dataset.aspect } : {},
      });
      anims.push(anim);
      // react-lottie's click-to-pause
      el.addEventListener('click', () => { if (anim.isPaused) anim.play(); else anim.pause(); });
    });
  }
  document.querySelectorAll('.pledge-lottie[data-lottie]').forEach(load);

  document.querySelectorAll('[data-scroll-to]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = document.getElementById(btn.dataset.scrollTo);
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const pledge = document.querySelector('[data-pledge-submission="disabled"]');
  if (pledge) {
    pledge.addEventListener('click', (e) => {
      e.preventDefault();
      const status = document.querySelector('.pledge__status');
      if (status) status.textContent = 'Pledge counting is not available: no backend connected.';
    });
  }
}());
