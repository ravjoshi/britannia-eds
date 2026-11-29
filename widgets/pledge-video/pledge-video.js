/**
 * pledge-video (widget) — the YouTube film under the pledge section (live EarthDay video row):
 * a 1200x600 embed centred with 80px / 120px padding (50px 20px 40px, fluid frame <= 768px).
 *
 * Schema: stardust/eds-schema/do-not-litter.json § pledge-video (no text items: the embed only).
 * Delivery form: widget (Step 2 D1) — the section carries no authored copy, only the player id;
 * a block-hosted embed URL is a davids-model D1 🔴 and the embed auto-block would need the frozen
 * scripts.js.
 *
 * Authoring: one paragraph holding only the widget link
 *   /widgets/pledge-video/pledge-video.html?v=<youtube id>
 * (`v` lands on data-v). dynamic-features.md #13: embed-passthrough, same src
 * (`?rel=0&autoplay=1`) and autoplay as live.
 */
export default function decorate(widget) {
  const id = (widget.dataset.v || '').replace(/[^\w-]/g, '');
  const frameHost = widget.querySelector('.pledge-video-frame') || widget;
  if (!id || frameHost.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  frame.width = '1200';
  frame.height = '600';
  frame.src = `https://www.youtube.com/embed/${id}?rel=0&autoplay=1`;
  frame.title = 'YouTube video';
  frame.setAttribute('allowfullscreen', '');
  frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
  frameHost.replaceWith(frame);
}
