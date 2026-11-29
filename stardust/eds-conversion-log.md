# EDS conversion log — www.britannia.co.in

## Publish decision (2026-11-27)

Decision: **publish** (made by the site owner before the run). Every delivered page, the
redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the
aem.live origin (deploy-batch.mjs without --no-publish, or POST https://admin.hlx.page/live/…).

## C0 foundation (2026-11-27)

### ⚠️ Font licensing alert (R-01)
Brand faces are self-hosted as captured (`fonts/`): TankerComplete (ITF Free Font License),
Work Sans and Raleway (SIL OFL 1.1), **Chaloops (commercial — web-embedding licence for this host
unverified)**. Banner at the top of `styles/styles.css`, table + remove path in
`fonts/LICENSING.md`. The owner's publish decision stands; the Chaloops licence must be confirmed.

### Runtime contract
`stardust/runtime-contract.json` — vanilla EDS: `.block` + `<name>-wrapper`, buttons
formatted-only in `p.button-wrapper`, fragment scripts inert. Chrome threshold `(width >= 1024px)`.

### Foundation decisions
- `styles/styles.css`: canon tokens + Tailwind-preflight base verbatim; structural layer kept
  (body gate, header reservation `--nav-height` 83px / 100px ≥ 1024 = the live main-wrapper
  offset under the fixed header). No shell cap (the source is fluid; DESIGN.json caps are module
  caps). Fallback faces: `work-sans-fallback`, `work-sans-bold-fallback`, `tanker-fallback`
  (metrics computed from the woff2 vs Liberation Sans / Sans Narrow; local() names the
  Linux-available faces). Red pill = `a.button`. Section style `legal` (closed set).
- Fonts in `styles/fonts.css` with the canon's own family names and ascent/descent overrides.
- Favicon: `favicon.ico` = captured `stardust/current/assets/favicon.ico` (no head.html change).
- Header/footer: template-slotted from canon header.html/footer.html (decode tier:
  template-slotted). BEM classes renamed kebab-case (`hdr-nav__link` → `hdr-nav-link`).
  Authored nodes are moved; the mobile header is a second rendering of the same nav (clones,
  instrumentation stripped, EW4). Logos + mega-menu product images uploaded to DA
  `/media/nav/` (the desktop logo is WebP bytes named .png in the capture → uploaded as .webp;
  the mobile logo is the raster embedded in the source's logo.svg, extracted to PNG, rendered
  `object-fit: contain` in the same 150×83 box). Icons (global, social, search, hamburger,
  chevrons, back-to-top, footer illustration) are code assets in `/icons/` (:icon: syntax in
  the documents for the global and social links).
- `/nav`, `/footer`: `Robots | noindex` metadata row; published.
- `.eslintignore` gains `stardust/` and `content/` (tooling + DA source, not runtime);
  `.hlxignore` gains `content/` and the two stray root PNGs.
- Lint: `lint:breakpoints` wired into `npm run lint` (no target set → direction check only).

### Shell page /privacy-policy
Default content + section style `legal` (title + CMS rich text). CMS inline-style spans dropped
(DA unwraps spans); their paint (Times New Roman, justified, #000, blue links, Work Sans mail
link) lives in the `legal` section style.

## Template campaign — archetype /campaign/cheese-it-up (2026-11-27)

- Triage: one section, `campaign-banner` = block (bespoke split composition, no Block Collection
  match closer than hero; own name). Decode tier: **template-slotted** (fixed composition: title /
  subtitle / text / CTA slots + media frame); authored nodes moved by role, flatten-tolerant.
  Schema: `stardust/eds-schema/campaign-cheese-it-up.json` (heading, heading, body, cta).
- Content model: one row, two cells (copy | photo). Title authored as `<h1>` (the source has no
  `<h1>` — its title is an `<h2>`; the single-h1 delivery contract wins, paint is identical:
  the slot wrapper carries the type, the heading inherits). Subtitle stays `<h3>`. CTA =
  `<strong><a>` red pill; block CSS restyles it to the live Cta_* (body face, .7rem padding,
  lift + pink shadow hover) and sets `target=_blank rel=noopener` on off-site CTAs (live).
- Variants `aptos` | `arial`: the CMS inline face on the live body copy (DA drops the spans;
  the block re-wraps the paragraph nodes in one presentational span so the body-face strut
  stays — live mixed-font line box is +1px per line at 360, gate round 1 Δh 10px).
  cheese-it-up = `aptos`; her-store = `arial`; the other siblings none.
- next/image intrinsic frame reproduced in JS (1296x660 sizer svg, photo covering it); the
  photo is DA media `/media/campaign/cheese-it-up-banner.webp` (live w=1920 rendition).
- Metadata: Title, Description, Image (listings contract: campaign emits title/description/image).

### Archetype landing — / (content/index.html)
Blocks (names = modules[], schema `stardust/eds-schema/index.json`):
- `home-hero` — template-slotted per slide, one row per slide (desktop + mobile banner pictures |
  headline, body, "Know More"). Slide 1 headline is the page `<h1>` (source has no h1; #57), the
  others `<h2>`. Fade .8s, auto-rotate 3 s, arrows, dots (captureState restored). "Know More" is a
  role=button div (live: onClick div, no href).
- `brands` — reconstructive: head row, then per category a one-cell name row followed by product
  rows (pack image | link to /product/<slug>, link text = product name, visually hidden label).
  All 7 categories / 36 products from the captured `__NEXT_DATA__` (packs = mainProductOption
  image, else first option; live next/image w=750 webp renditions, 7 captured ones reused) —
  captureState restored: cards visible, 5/4/2 per view, .5s slide, 2 s autoplay once in view,
  non-infinite (stops at its last position, as react-slick), tabs + select filter, `/#<Category>` hash selects the tab. Tabs are role=button divs with aria-pressed (live: plain buttons; EW7).
- `initiatives` — reconstructive card rows (image | linked `<h3>` + teaser); card-as-link (EW6);
  non-infinite .5s slide, 2 s autoplay up to the last position, prev disabled at start.
- `pillars` — template-slotted head (cookie, eyebrow, `<h2>` with the lowercase "i" as `<em>`,
  description) + card rows (image | `<h3>` with the red suffix in `<strong>`); hover scale 1.04.
- `news-carousel` — reconstructive card rows (image | `<h3>` linked out, summary, date) + the
  bold "View All News & Media" link (primary button, CTA-module size); infinite 2 s autoplay,
  linear .5s. Autoplay intervals are the live slick settings read from the source JS chunks
  (hero 3 s default/fade .8s; brands, initiatives, news autoplaySpeed 2000).
  Media-coverage items are authored rows (dynamic-features row 3), 6 most recent as on the proto.
Icons (arrows, campaign button, news arrow, select chevron) are per-block code assets; editorial
images in DA `/media/landing/` (63 files). D3 🟡 x4 (head row 1 cell vs 2-cell item rows: container shape).

### Archetype blog-post — /blogs/is-cheese-gluten-free (content/blogs/is-cheese-gluten-free.html)
Blocks (names = modules[] + `table`; schema `stardust/eds-schema/blogs-is-cheese-gluten-free.json`):
- `blog-progress` — template-slotted. The Wisebite subnav (live: outside `.main-wrapper`, no
  owner in the plan) + the reading-progress bar. Authored one `<ul>` (link per item, nested `<ul>`
  = dropdown; targets probed on live: About → /wisebite, India Loves Snacking, The Snack Trap
  (4 sub-pages), The Wisebite Program (3)); the bold item is active (Blogs), else longest path
  prefix. As on live the items are text that navigates (router pushes, no anchors): links are read
  and unwrapped (EW6), the label is role=link + Enter. Mobile switcher = presentational clone of
  the active label (EW4) + arrow opening the list. Progress bar: scaleX = scrollY / (scrollHeight
  − innerHeight) (verified on live: 800px → 0.2162), fixed at 90/100px once its slot reaches it
  (sticky cannot escape the EDS section). Subnav painted at 88/100px as on live (flow offset).
  D1 🟡 justified: bespoke interactive component.
- `blog-post-hero` — template-slotted (picture | date `<p>`, `<h1>`, deck `<p>`); Wisebite badge
  = code asset `/icons/wb-logo.svg` (identical on all 39 posts). D1 🟡 justified: bespoke layout.
- `blog-more` — reconstructive container: `<h2>` row opens a column; picture | h3 + chip `<p>`s
  (icon picture + label) + shop link = pick card; `<h3><a>` rows = numbered related posts
  (card-as-link, EW6; live h3 + router click); `<strong><a>` row = the column CTA (pill).
  Related posts are authored rows (document-first; index top-up not wired — no query index yet).
  D3 🟡 (1-cell head/CTA rows vs 2-cell card rows: container shape).
- `table` (added; Block Collection model) — the CMS comparison table in the body (17/39 posts carry
  one; a bare DA table would become a block named after its first cell). First row = header (th).
  Cell paint = the CMS inline padding (18px 10px head, 24px 10px body; 94/134 cells).
- Body = default content + section style `blog-body` (CSS rides blog-post-hero.css; foundation
  request filed). Articles flatten to h2 + prose; the CMS veg badge is authored as a
  `:veg:Processed&nbsp;Cheese` paragraph overlaid on the image above (`/icons/veg.svg`).
  CMS inline spans dropped: body copy renders Work Sans (77 % of posts; this archetype's spans
  were Arial — residual), the grey "Disclaimer:" label renders black.
- Metadata (listings contract, blog-post): Title, Description, Keywords, publication-date
  2026-06-26 (CMS `date`), blog-category `blogs`, tags `Dairy, Cheese` (CMS product category +
  product); image = og:image from the hero (EDS default; an Image row trips D14).
  Contract gap: posts are in the "Blogs" tab — none of india-love-snacking | the-snack-trap |
  what-is-it applies (those are standalone pages), so `blogs` is emitted.
- Icons/code assets: `/icons/{wb-logo.svg, veg.svg, blog-bg-texture.svg, drop-down-arrow.webp}`;
  editorial images in DA `/media/blog-post/` (8 files).

### Product archetype /product/good-day (template `product`, 32 pages)

Triage: four sections, all blocks (repeat groups or bespoke interactive composition); section
heads ("Explore the range", "<Brand> - Tales", "More goodness for you" + "Related brands") are
default content above their block, painted in place via `.<block>-container
.default-content-wrapper` (no reabsorption). Schema: `stardust/eds-schema/product-good-day.json`.
Content model is generated from the source CMS payload by `stardust/rollout/product-content.mjs`
(captured page `__NEXT_DATA__` → content document + media URL list) so the 31 siblings fill the
same rows: run it per page, download the URL list into one folder, `da-media-upload.mjs --scope
product`, then the per-page chain.

- `pdp-banner` — template-slotted; one cell per row: cinemagraph link (`/media/product/*.mp4`,
  uploaded via da-media-upload #161; a `<picture>` row is the still fallback) | `<h1>` brand,
  `<h2>` tagline, story `<p>` | `<ul>` social links (`<li>` = icon picture + `<a>` network).
  Source has no h1: brand title authored as `<h1>`, tagline `<h2>` (live h2/h3). Live social
  icons are `<button>`s without labels → real links; label clipped beside the icon (a11y gain).
  Video link `@ew-exempt` (config). D1 🟡 justified: bespoke composition.
- `pdp-range` — reconstructive; labels row (`PRODUCT HIGHLIGHTS` | `SHOP ONLINE`, shown once, moved
  into the active pane) + one row per variant: tab cell (thumb picture, brand `<p>`, short name
  `<p>`) | pane cell (`<h3>` variant name, pack pictures, description, `<ul>` highlights = icon +
  label, `<ul>` shop = retailer logo + link). All 9 variants authored from the CMS payload
  (captureState restore: only the active panel was in the live DOM). Tabs are `div[role=tab]`
  (EW7), thumbnails + select thumbnail are presentational clones (EW4); the mobile select's
  options repeat the variant names (the one place the block writes words — ai-readability cost).
  Restored: selected-variant thumbnail beside the select (live shows a 1x1 placeholder).
  Pane title `<h3>` (live h2). Nutrient table images and Ingredients exist in the CMS but are not
  rendered on live (probed) — not authored.
- `pdp-tales` — reconstructive; one row per video: thumbnail picture | caption `<p>` + YouTube link
  (`@ew-exempt`). Card click opens a modal player (youtube embed, autoplay; live modal geometry);
  video URLs harvested from the CMS payload (captureState restore). Biscuits, play icon, yellow
  wave = block code assets (`blocks/pdp-tales/`).
- `pdp-related` — reconstructive; one row per brand: pack picture | `<h3>` name + link `<p>`;
  whole card is the link (absolute overlay, label visually hidden). Marie Gold's empty live
  label authored as "Marie Gold" (a11y). Cards keyboard-reachable (live tabindex=-1 dropped).
- Carousels: slick geometry per block (no shared module — scripts/ frozen): one step per arrow,
  .5s, non-infinite, prev disabled at start; related arrows only < 768. Arrows = inline SVG data
  URIs.
- Metadata (listings contract, product): Title, Description, Image (main variant thumbnail),
  product-category `biscuits` (CMS category, kebab-case).
- Editorial media: DA `/media/product/` (65 files incl. the 15 MB cinemagraph). CMS renditions:
  Strapi `large_` for originals > 1500 px, `small_` for icons.
Gate (preview origin, 3 rounds/width): 1440 pixel 2.77 % Δh 0, 360 2.35 % Δh 0; clip = the live
news-card copy truncation (clip-allow 2/1); content MISSING waived in gates/all-<w>/overrides.json —
unheld-probe carousel state, live news drift (items newer than the capture), brand-card link label
(live next/image sizer alt="" → title). Residual for the user: brand cards render populated where
the frozen live reference shows them (capture-state restored).
- Gate (preview origin): 1440 aligned 1.56 % Δh 38 px (0.8 %), 360 aligned 1.9 % Δh 18 px — PASS
  (3 rounds at 1440: unit selectors for the served side added to `stardust/replica/units.json`;
  shop link stretched). Residuals: CMS article break before "Here are a few…" (~40 px, no h2 to
  carry it in default content), grey "Disclaimer:" label renders black, 3 Work Sans paragraphs
  render Arial under `arial`.

## Template campaign — siblings (8) on `campaign-banner` (2026-11-27)

- Variance probe (`stardust/.work/rollout/campaign/variance.json`, 1440): every delta is content
  geometry (copy length, no subtitle, no photo); no style variance → no new variant. her-store
  keeps `arial` (CMS span `font-family:Arial`).
- Photo-less pages (har-pocket-ab-dustbin, nutri-plus): the live banner has no media column; the
  block's media slot is optional (copy takes the full row). davids-model D1 (prose-only block) is
  accepted: the block owns the title/subtitle/CTA paint and the banner padding — default content
  would fork the template.
- bourbon-it-season-2 has no subtitle (h3 slot omitted). Photos: DA media
  `/media/campaign/<page>-banner.webp` (live w=1920 renditions).
- britannia-a-eye, wise-bite: live `<title>` empty and description literal `null` → Title = the
  headline, no Description (deviation recorded in the sidecars).
- wise-bite: the trailing `&nbsp;<br>&nbsp;` of the CMS paragraph is dropped by the DA pipeline.

### Archetype news-article — /article/britannia-cake-elevates-special-moments-making-them-truly-unforgettable
Block (modules[] = `news-article`; schema `stardust/eds-schema/article-britannia-cake-elevates-special-moments-making-them-truly-unforgettable.json`):
- `news-article` — template-slotted, one block for the whole article (banner + 25/50/25 content row
  + share panel + mobile FAB/modal). Rows classified by content: the row holding the `<h1>` = title +
  deck; a last row holding only a heading = share-panel title; every other row = rich-text body
  (moved in order). Share targets (Facebook/Twitter/LinkedIn/WhatsApp pair sm:hidden|sm:flex/copy
  link) are built in code from `location.origin + pathname` (live points at www.britannia.co.in);
  icons are block code assets (`blocks/news-article/icons/`). Modal heading = presentational clone
  (EW4); FAB opens the modal + `body.overflow-hidden` (live scroll lock); copy link → clipboard +
  "Copied to Clipboard". Divider `<hr>` is code (decorative). D1 🟡 justified: bespoke composition.
- CMS inline spans (Verdana, #000, justify, link #1155cc) are not authorable in DA → painted by
  block CSS on every body paragraph (the two non-justified live paragraphs render justified: residual).
- Metadata (listings contract, news-article): Title/Description = the live fallback strings
  (no CMS MetaData), publication-date 2025-12-19 (CMS `date`), news-type `news`, tags `blogs` (CMS
  `tags` verbatim); no CMS image → og:image falls back to the body image (EDS default).
- Editorial image in DA `/media/news-article/` (1 file).
- Siblings (cluster, 2026-11-27): blinkit gingerbread (`/article/britannia-cake-and-blinkit-…-in-mumbai`)
  and fudge-it (`/article/britannia-cakes-turns-love-s-little-slip-ups-into-a-fudge-it-moment`) on the
  same block and encoder (`stardust/.work/rollout/news-article/bin/encode.mjs`). Variants (fudge-it only):
  `small-images` = the CMS `image_resized` pictures (inline width 34.49/34.84 %) at 34.5 % of the text
  column; `spaced` = one blank line (24px) between body paragraphs, the CMS `<p>&nbsp;</p>` rhythm the DA
  pipeline drops (round 1 Δh 223px FAIL → round 2 Δh -41px PASS). Listings metadata per page from the
  CMS record (date / type / tags). DA media `/media/news-article/` (+5 files).

## Template partner-form — archetype /distributor (2026-11-27)

- Block `partner-form` (D1: block, not widget — authors own the heading, note, subheadings and
  field labels as rows). Decode tier: reconstructive (field rows = repeat group; pairs → two-up
  groups, a subheading row restarts the pairing). Schema `stardust/eds-schema/distributor.json`.
- Rows: head (`<h1>` + note) · subheading (one cell) · field (5 cells: label | placeholder or
  placeholder + `<ul>` options | type | name | limits) · submit row (type `submit`). Labels end in
  `*` = mandatory. Type/name/limits cells and placeholders/options/submit value are `@ew-exempt`
  (form controls cannot host the editor). davids-model 🟡 D10/D3 (5 columns, 1/5 cell rows)
  accepted: the field definition is a genuine per-field table.
- Labels: the authored `<p>` moves into `div.partner-form-label` (id) and the control gets
  `aria-labelledby` — a `<label>` wrapper would steal the editor's click focus (EW7).
- regulated-pii (dynamic-features #8): submission DISABLED — `form[data-submission=disabled]`,
  submit prevented, status "Submission is not available: no backend connected." Live validation
  copy (`p.text-error`) and GTM `distributor_form_submit` wait for the backend decision.
- No editorial images on the page (no DA media). Metadata: Title, Description (no og:image on live).

## Template legal — siblings /terms-of-use, /disclaimer (2026-11-27)

- Archetype encoder reused (default content + Section Metadata style, no block). CMS body verbatim;
  `<p>&nbsp;</p>` spacers → `<p><sub>&#8203;</sub></p>` as on the archetype; the two
  `britannia.co.in/` links localized to `/` (localize-links also localized the archetype's
  terms-of-use link now that the page exists; /privacy-policy re-published).
- Variance (stardust/.work/rollout/legal/variance.json): the siblings' CMS body carries no inline
  Times spans, so live paints Work Sans 16/24, start-aligned, black links. Authored as style
  `legal, plain` (variant `plain` recorded); the rule lives in the frozen `styles/styles.css`, so it
  is a foundation request (stardust/rollout/foundation-requests.md, cluster-legal). Until it lands
  the `legal` Times rule applies and the pixel gate fails (residual: Δh -378px @1440 on terms-of-use).

## Template wisebite — archetype /india-love-snacking (2026-11-27)

- Blocks = modules[] (schema `stardust/eds-schema/india-love-snacking.json`):
- `wisebite-banner` — template-slotted. Rows classified by content: `<ul>` = the Wisebite subnav
  (same model/behaviour as `blog-progress`'s subnav, no progress bar — ported, no cross-block
  import; bold item = active, EW6 unwrap, mobile switcher = EW4 clone), picture = banner in the
  next/image 5000x2800 intrinsic frame (baseline gap kept), rest = intro copy on red. Live intro is
  one text run split by `<br><br>`: authored as blocks spaced one line-height apart; the first
  sentence is the page `<h1>` (source has no h1; inherited paint, identical). `<sup>[3]</sup>`
  source links open in a new tab as on live.
- `wisebite-cards` — reconstructive (one row per card: picture | `<p><a>` destination). Card =
  `<a>` (live: next/link div, no anchor); the authored link is unwrapped, its `<p>` kept as the
  visually hidden accessible name. Pill/shadow/dot/read-more art are code assets
  (`/icons/wb-box-shadow.webp`, `wb-read-more.webp`, `wb-prev-arrow.svg`, `wb-next-arrow.svg`).
  One DOM: row of 3 from 1024px; <768 react-slick-equivalent slider (infinite wrap, .5s slide,
  swipe/drag, a drag never follows the link; arrows off-screen ±25px as on live); 768–1023 hidden.
- Editorial images in DA `/media/wisebite/` (4 files). Metadata: Title `Britannia` (live has no
  title), Keywords; description/og:image are the EDS defaults (live has none).

### Blog-listing archetype /blogs (template `blog-listing`, 1 page)

Triage: two sections plus the Wisebite sub-navigation. Schema: `stardust/eds-schema/blogs.json`.
- `blog-progress` (reused unchanged, blog-post unit) — Wisebite subnav; the listing has no reading
  bar on live, hidden by a scoped rule in `blog-listing-hero.css`
  (`main .section:has(.blog-listing-hero) .blog-progress .bp-progress`).
- `blog-listing-hero` — template-slotted (eyebrow `<p>`, `<h1>`, link `<p>` CTA, flat one cell).
  Wisebite badge `/icons/wb-logo.svg`, spark `/icons/blogs-element.svg`, wave background
  `/icons/blogs-hero-bg{,-mobile}.svg` = code assets. Featured post chosen by the author.
  D1 🟡 justified: bespoke composition.
- `blog-list` — reconstructive container: `<h2>` head row; one row per post
  (picture | date `<p>`, `<h3><a href>` title, excerpt `<p>`), card-as-link (EW6), mobile date =
  presentational clone (EW4). Search box + both pagers (15/page >= 1024, 5/page below) are code.
  D3 🟡 (1-cell head row vs 2-cell card rows: container shape).
- Listing (dynamic-features #4, index-backed, document-first): the document authors ALL 56 posts
  the live CMS lists (`/admin/api//blogs?sort=date:desc`, verbatim title/excerpt/date (IST)/banner
  image + alt) so the pager matches live ("1 2 3 4" / "1 2 3 … 12") and the 39 roster posts are
  reachable. Posts not in the inventory (17, incl. all of page 1) link to `/blogs/<slug>` and 404
  until/unless delivered — the listing itself never depends on them. `/query-index.json` top-up:
  posts not authored are appended (newest first), authored cards without a picture take the index
  image; no index (404 today — no index config yet) = authored rows only.
- Restored behaviour: client-side pagination with an animate-pulse skeleton (450 ms) on page change,
  `?page=N` links, keyword search (every word, title + excerpt; live behaviour not observed).
- Metadata: Title `Britannia` (live `<title>` empty), Description `null` (live verbatim — owner flag),
  Keywords as live. Editorial images in DA `/media/blog-listing/` (56 files).

### News-listing archetype /news-and-media (template `news-listing`, 1 page)

Triage: one block for the whole listing (modules[] = `news-media`). Schema `stardust/eds-schema/news-and-media.json`
(generated from a `<section class="news-media">` wrapped copy of the prototype, `.work/deploy/news-listing/proto-schema.html`).
- `news-media` — reconstructive container (D11: no collection pattern; tabs + cards in one stateful
  block, #28). Rows classified by content: head row `<h1>` | banner picture (next/image intrinsic
  1600x250 rebuilt); tab row = one `<p>` holding one link (label; `?tab=<id>` href) — every card row
  after it belongs to that tab; card row = picture | `<p>` date (displayed DD-Mon-YYYY), `<h3><a>`
  title, `<p>` summary. Card = `<article>` + overlay link + arrow link (live NewsCard), title anchor
  unwrapped (EW6); tab label `<p>` moved into the tab link; `<select name=tabfilter>` options are
  presentational copies (EW4). Tab/type/arrow/search/select icons = block code assets. D3 🟡
  (1-cell tab rows vs 2-cell card rows: container shape, as blog-list).
- Listing (dynamic-features #3, index-backed, document-first): the document authors ALL items the
  live Strapi API lists for both tabs (`/admin/api//articles?filters[type]=news&filters[tags]=…
  &sort[0]=date:desc`, snapshot 2026-11-27): 265 media coverage (outbound publisher links, new tab)
  + 90 blogs (image-less on live). Tie order: live page 1 (8) / pages 1–2 (16) verbatim, rest
  date desc, id desc. Article links stay on https://www.britannia.co.in/article/… except the 3
  roster articles (localized to /article/…). `/query-index.json` `/article/*` rows not authored are
  topped up into the tab named by `news-type`/`tags`.
- CMS data repairs (live renders both as broken document-relative links): id 513 Google-redirect
  externalLink → its `q=` target; id 481 externalLink holding body text → the source article page.
- DA html2md caps a document at 200 images (preview 409 "maximum number of images reached: 259 of
  200"): the newest 182 media-coverage cards + all blogs stay in /news-and-media (180 images); the
  remaining 83 live in the continuation document `/fragments/news-and-media-more` (same block rows,
  its tab row selects the tab), referenced by a link-only row (`@ew-exempt` config) and appended
  from its `.plain.html` after the first render.
- Restored behaviour: tab switch + `?tab=` deep link, title search (contains, case-insensitive;
  live is server-side `$containsi`), 8 per page + Load More (+8, hidden when exhausted), "No items
  found.", lazy tab icons. Card hover scale(1.04) CSS.
- Page background white: `body:has(.news-media)` in block CSS (foundation request filed).
- Metadata: Title/Description verbatim from live. Editorial images in DA `/media/news-listing/`
  (258 card images, 640w webp as the live srcset picks; 37 avif originals re-encoded to webp; banner).

### About archetype /about-us (template `about`, 1 page)

Triage: eight blocks = `_meta.json` modules; schema `stardust/eds-schema/about-us.json` (proto
sections wrapped per module in `stardust/.work/deploy/about/proto-schema.html`). Every next/image
frame is rebuilt as `span.nimg > span.nimg-sz > sizer img` + the authored picture (live intrinsic
boxes: 1000², 620×500, 250², 413×849, 160×268, 273×97 / 211×158).
- `about-hero` — reconstructive (one picture per row). Marquee restored (captureState): pre-clones
  4 (2 below 768), post-clones = n, starts on real slide 4, 5000 ms linear step, wraps; clones
  stripInstrumentation (EW4); off under reduced motion.
- `about-whoweare` — template-slotted (`<h1>` + description). D1 🟡 justified: module of the
  archetype (live text-container with its own band/padding).
- `milestones` — template-slotted head (h2, intro, `<strong><a>` Read More) + reconstructive cards
  (picture row = photo card; picture-less row with link = red button card). Read More keeps the
  live `/about-us#!` (live opens the long description in place; not captured). START → source host
  (`/about-us/milestones` not in the roster).
- `leadership` — reconstructive container: h2 head row; a one-cell paragraph row opens a group
  (tab label); picture | name + designation rows are cards. All three groups authored from the
  captured CMS data (12 / 15 / 16; live order, unordered leaders last) — tabs + mobile select
  switch groups (captureState restored); grid >= 768 / one-per-view slider < 768, cards move
  between them as on live. Option texts are `@ew-exempt` derived copies.
- `about-pillars` — template-slotted head + reconstructive items (picture | h3 + CTA); hover
  expand restored. Leaf art = code assets (`blocks/about-pillars/pillar-leaf-{1,2}.png`).
- `wadia-group` — template-slotted; the h2's link becomes the live full-cover overlay (EW6).
- `awards` — head (h2 + "Year" label) + one row per award (picture | description | year); all 57
  CMS awards authored; Year select filters, one-per-view carousel with round arrows when > 1
  (live probe 2026-11-27: slick 1/view, no loop, arrows 44px). Cup icon = code asset.
- `joint-venture` — head + one row per venture (2 logos | h3, text, CTA). The Britannia logo SVG
  wraps a raster → the embedded PNG uploaded (`logo_1984fa7e51.png`).
- Links outside the roster (`/about-us/milestones`, `/article/*`) and `/impact` (not yet delivered)
  stay on https://www.britannia.co.in. Editorial images in DA `/media/about/` (107 files; leaders
  and awards beyond the captured panels fetched from media.britannia.co.in originals).
- Metadata: Title / Description / Keywords as live.

## C-archetype careers — `/careers` (4 blocks)
Triage: four blocks = `_meta.json` modules; schema `stardust/eds-schema/careers.json` (proto
sections wrapped per module in `stardust/.work/deploy/careers/proto-schema.html`). next/image frames
rebuilt as `span.nimg > span.nimg-sizer > sizer img` + the authored picture (400×527 tab, 380×254
rail card, 413×849 philosophy card; hero bg fills).
- `careers-hero` — template-slotted (picture, h1, sub-title, `<strong><a>` WE'RE HIRING → turbohire,
  external, `target=_blank` set in JS as on live). D1 🟡 justified: bespoke full-bleed photo hero.
- `careers-values` — template-slotted (h2 with the red run in `<strong>` and the semibold "i" in
  `<em>`, copy, film, closing copy). The film (62 MB, over the 36 MB DA video cap) stays on
  media.britannia.co.in, authored as a link paragraph (`@ew-exempt`, rendered as the muted autoplay
  `<video>`). The live closing paragraph's leading `<br>` = one line-height top padding on a tail
  wrapper (DA drops a leading break). D1 🟡 justified: bespoke composition.
- `careers-culture` — reconstructive container: a row with a heading opens a tab (picture | tab h3 +
  line | panel h3, copy, optional h4 inner title); heading-less rows are its rail cards (picture |
  label). Tabs are `div[role=tab]` (EW7: no `<button>` hosting authored text); accordion heads
  (< 640) are EW4 clones; rail = slick geometry (4/2/1 per view, arrows step one card, hidden ≥ 1024).
  The igniting panel's live `<p>&nbsp;</p>` is the zero-width `<sub>` spacer paragraph. D3 🟡: tab
  rows 3 cells, card rows 2 (container shape).
- `careers-policies` — h2 row + one row per card (picture | h4 + copy); the < 640 title above the
  copy is an EW4 clone. D3 🟡: head row 1 cell, card rows 2.
- No in-page links to pages outside the roster; metadata Title / Description / Keywords as live.

## C-archetype impact — `/impact` (5 blocks)
Triage: five blocks = `_meta.json` modules; schema `stardust/eds-schema/impact.json` (proto sections
wrapped per module in `stardust/.work/deploy/impact/proto-schema.html`). next/image frames rebuilt as
`span.nimg > span.nimg-sizer > sizer img` + the authored picture (1920×734 hero, 413×849 pillar,
1920×1215 highlight, 15×15 arrow).
- `impact-nav` — template-slotted (`<h1>` rendered sr-only as on live + `<ul>` of links). Active
  item = link to the current path (first-item fallback). Fixed #2b2b2b bar ≥ 640; < 640 the collapsed
  list is an EW4 clone with the arrow toggle (captureState restored). D1 🟡 justified: bespoke nav.
- `impact-hero` — template-slotted (picture, h2, optional sub-title, dropdown label paragraph + `<ul>`
  of report PDFs). The label moves into the `a[role=button]` (no `<button>`, EW7); the list opens on
  click (captureState restored), links open in a new tab as on live. Variant `footer` = live
  Hero_hero-footer (taller, no blur, negative bottom margin under the footer; its empty live
  sub-title keeps its margin slot). Top and footer lists differ in the FY2023-24 URL, as on live.
  Arrow icon = code asset. D1 🟡 justified: bespoke photo hero.
- `impact-approach` — template-slotted (h2 + copy). D1 🟡 justified: live module with its own leaf
  decorations / padding.
- `impact-pillars` — template-slotted head + reconstructive items (picture | h3 + `<strong><a>`
  Read More); hover expand restored (60 % / 140 % ≥ 1024). Leaf art = code assets. D3 🟡 container.
- `impact-highlights` — head (h2) + one row per card (picture | card h2 | stat value/label paragraph
  pairs | note). Values render as inline paragraphs on the stat line box (live inline `<span>`);
  the live empty spacer paragraph before the note = 1.5rem padding. D3 🟡 container.
- Links outside the roster (`/impact/governance|people|resources|growth`) stay on
  https://www.britannia.co.in. Editorial images in DA `/media/impact/` (9 files). Metadata Title /
  Description / Keywords as live.

## C-archetype contact — `/contact` (1 block)
Triage: one block = `_meta.json` modules (`contact`); schema `stardust/eds-schema/contact.json` (proto
module wrapped in `stardust/.work/deploy/contact/proto-schema.html`).
- `contact` — template-slotted shell (h1 title, tab bar, dark < 768px select, white panel frame) +
  reconstructive panels, rows classified by content: tab row (icon picture | title) opens a panel;
  office rows (name | address | phone) → the card list; one-cell text rows → panel copy; field rows
  (5 cells, partner-form model: label [+ hint paragraph] | placeholder / options `<ul>` | type | name |
  options) → the form. The last heading row before the first field is the form head (h2 + note),
  one-cell rows after it are subheadings; copy rows before it are the Consumer Feedback intro (left
  column) — a form with no intro renders as the Business Inquiry card. Option tokens carry the live
  layout (`half` / `third` / `stack` / `narrow` / `accent` / `spaced`); types add `date` (plain text
  input, live react-datepicker not rebuilt), `file` (upload button + hidden input) and `choice` (the
  business-category `<ul>`, first item active, click selects). All three panels are rendered and
  toggled with `hidden` (live React swaps one panel; same trigger/count). Tabs are `<a href="#"
  role="tab">` hosting the moved title `<p>` (no `<button>`, EW7); select options are derived (EW5).
  Icons: next/image 48×48 frame (`span.nimg` + sizer) around the authored picture (DA
  `/media/contact/`, 3 files, 96 px renditions). Intro paragraphs: the live leading `<br>` = 1.5em
  top padding (DA drops a leading break). D10/D3 🟡 accepted (field table, container shape).
- regulated-pii (dynamic-features #10/#11): both forms submit-disabled exactly as partner-form —
  `form[data-submission=disabled]`, submit prevented, status "Submission is not available: no
  backend connected."; nothing leaves the page.
- No in-page links besides two mailto links; metadata Title / Description / Keywords as live.
  Unit `contact-office-card` gained the served selector `.contact-offices-list > .contact-office`.

## C-archetype pledge — `/do-not-litter` (2 blocks + 1 widget)
Triage: `_meta.json` modules `pledge-hero`, `pledge`, `pledge-video`; schema
`stardust/eds-schema/do-not-litter.json` (proto modules wrapped in `stardust/.work/deploy/pledge/proto-schema.html`).
- `pledge-hero` — template-slotted (support paragraph `<em>` line 1 / `<strong>` line 2, then the
  "Join the Mission" label paragraph — plain text as on live, a `div[role=button]` hosts it (EW7) and
  smooth-scrolls to `#container2`). D1 🟡 justified: bespoke hero with lottie. Pocket illustrations,
  logo, button shape, banner = code assets in the block folder (live site-static `/images/*.svg`,
  alt="", 6–11 MB composites over the DA 40 KB SVG cap). Lottie "Every pocket" loop + autoplay
  (lottie-web 5.12.2 `blocks/pledge-hero/lottie.min.js`, shared with `pledge` by script src, no import).
- `pledge` — template-slotted, block id `container2`; cell 1 h1 / body / h4 button label, cell 2 count
  paragraph (`00024237`, split in place into 8 digit tiles, last tile #0E8550) / caption. Dustbin lottie
  single pass on load. dynamic-features #12 interim: "Take the Pledge" sends nothing, status "Pledge
  counting is not available: no backend connected."
- `pledge-video` — **widget** (`widgets/pledge-video/`, link `?v=FigGTM3U_d4`): a block-hosted embed URL
  is a davids-model D1 🔴 and the embed auto-block needs the frozen scripts.js. Same src
  (`rel=0&autoplay=1`) as live (#13).
- Metadata: Title "Earth Day" (live); Description + Image added for the listings contract (live has
  none; Image = the pocket illustration rasterised on the hero green, DA `/media/pledge/`).
- Units: `pledge-counter-digit` gained the served selector `.pledge-counter .pledge-digit`.
- Relink: `/campaign/har-pocket-ab-dustbin` "Know More" → `/do-not-litter` (re-deployed, live).

## Template product — siblings cluster product-1 (8) on pdp-banner / pdp-range / pdp-tales / pdp-related (2026-11-27)

- Content: `stardust/rollout/product-content.mjs` per page (unchanged model); render sources from
  `stardust/.work/rollout/product/bin/gen-src.mjs` (prototype fork, CMS payload). Variance probe
  `stardust/.work/rollout/product/variance.json` (1440): every delta is content count/geometry —
  no style variance → no variant class; the block changes below are data-driven.
- Single-variant products (biscafe, bourbon, cakes-fudge-it, dahi, dairy-whitener): live has no
  tab rail, no select and no "Explore the range" title → the helper omits the heading when the
  source has none; `pdp-range` adds `.pdp-range-single` (rail kept in the DOM for EW, hidden).
- Carousels (range tabs, tales, related): `.carousel.is-static` when every slide is in view
  (slick slideCount ≤ slidesToShow) → no arrows, track centred (slick-track margin auto). Related
  arrows now follow the slide count at every width (bourbon: 4 brands → arrows at 1440, as live).
- Still banners (jpg/png): live next/image frame 1296×660 object-cover, span min-height 220px
  (360: 324×220) → `.pdp-banner-media img` aspect-ratio 1296/660, cover, min-height 220px, kept
  inline (the live inline-block frame's 8px baseline gap).
- Variants (`migrate.mjs variant`): `pdp-banner (framed)` — a video standing in for a live still
  keeps the still's frame (biscafe).
- Variant order: live sorts `product_options` by the CMS `order` field (stable, missing = 0) —
  the helper does too (50-50); related link labels keep the live anchor text (cakes-layerz,
  dairy-whitener), entities decoded once.
- biscafe banner: 37 MB animated GIF → H.264 mp4 (ffmpeg, crop 1280×652 = the live frame),
  `/media/product/biscafe4-dfa7b78f8e.mp4`, authored as the cinemagraph link
  (`product-content.mjs --banner-mp4`); deviation recorded in the sidecar.
- D1 (pdp-banner prose-only) and D4 (SVG icons verified pure-vector) as for the archetype.

## Template product — siblings cluster product-2 (8) on pdp-banner / pdp-range / pdp-tales / pdp-related (2026-11-27)

- gobbles, gourmet-breads, jim-jam, little-hearts, marie, milk-bikis, muffils, nice-time: same tooling as
  product-1 (`product-content.mjs`, `gen-src.mjs`), variance probe reused; no block, CSS or variant change.
- Data-driven shapes only: gourmet-breads 16 variants (largest tab rail so far), little-hearts / nice-time
  single variant (`.pdp-range-single`, no range heading), gobbles / gourmet-breads / muffils / nice-time no
  tales (block omitted), gobbles / muffils no social links (empty list row omitted by the helper).
- Banners: little-hearts and milk-bikis are CMS cinemagraph mp4s (15 MB / under the 36 MB video limit,
  `/media/product/<web-name>.mp4`); the rest stills. No GIF banners in this cluster → no framed variant.
- Gate (published, preview origin, round 1): 1440 worst marie 1.91 % Δh 8, 360 worst gobbles 1.82 % Δh 32;
  MISSING 0 / HIDDEN 0, clipped 0 on all 8.
- Residual: five blog posts now link absolutely to /product/gourmet-breads, /product/little-hearts etc.
  (`localize-links --dry-run` → 5 files under content/blogs/); left for the blog-post owners' relink pass.

## Template product — siblings cluster product-3 (8) on pdp-banner / pdp-range / pdp-tales / pdp-related (2026-11-27)

- nutrichoice, nuts-and-raisin, paneer, pure-magic, roll-yo, tiffin-fun, tiger, toastearusk: same tooling
  (`product-content.mjs`, `gen-src.mjs`), variance probe reused; no block, CSS or variant change.
- Data-driven shapes only: nutrichoice 13 variants + 4 tales; nuts-and-raisin / paneer / tiffin-fun single
  variant (`.pdp-range-single`, no range heading, no tales, no social); roll-yo no tales / no social.
- Banners: nutrichoice and pure-magic are CMS mp4s (11 MB / 0.5 MB, `/media/product/<web-name>.mp4`); the rest
  stills (tiffin-fun 6000 px png → Strapi `large_` rendition). No GIF banners → no framed variant.
- Gate (published, preview origin, round 1): 1440 worst roll-yo 3.25 % Δh 8, 360 worst toastearusk 1.93 % Δh 56
  (offsets within roster tolerance); MISSING 0 / HIDDEN 0, clipped 0 on all 8.
- Residual: `localize-links --dry-run` now finds 21 absolute links in 19 content/blogs/ files (several point at
  the new nutrichoice / paneer / tiffin-fun pages) — left for the blog-post owners' relink pass.

## Template product — siblings cluster product-4 (7) on pdp-banner / pdp-range / pdp-related (2026-11-27)

- treat, treat-creme-wafers, treat-croissant, veg-cake, wheat-flour-breads, white-bread, winkin-cow: same tooling
  (`product-content.mjs`, `gen-src.mjs`), variance probe reused; no block, CSS or new variant class.
- Data-driven shapes only: 2–7 variants each, no tales on any (block omitted); treat-creme-wafers / veg-cake /
  winkin-cow no social links (row omitted); winkin-cow 2 related brands.
- Banners: winkin-cow CMS mp4 (`/media/product/winkin-cow-1-5258a03373.mp4`); wheat-flour-breads 54 MB animated
  GIF (1280×720) → H.264 mp4 cropped 1280×652 (0.8 MB, `/media/product/breads2-b23a364384.mp4`), authored with
  `--banner-mp4` → `pdp-banner (framed)` variant + media-format deviation in the sidecar (as biscafe); rest stills.
- davids-model-lint D1 🔴 on treat-croissant is a false positive: its only social link is a YouTube *channel*
  (`/channel/…`, icon + label list item), not an embed; other pages pass only because their list has >1 link.
- Gate (published, preview origin): 1440 worst treat-creme-wafers 1.7 % Δh 8, 360 worst treat-croissant 2.9 %
  Δh −2; MISSING 0 / HIDDEN 0, clipped 0 on all 7. treat-croissant 360 round 1 failed only on a
  WorkSans-Medium font-not-loaded flake; round 2 with no change PASS.
- Residual: `localize-links --dry-run` still lists absolute product links in 18 content/blogs/ files — left for
  the blog-post owners' relink pass.

### Blog-post siblings, cluster blog-post-1 (8 posts, /blogs/*)
Encoder = `stardust/.work/rollout/blog-post/bin/blog.mjs` (media | src | encode | check), driven by the
capture's CMS record (`__NEXT_DATA__` props.pageProps.blog); reproduces the archetype's content file
byte-for-byte (modulo entities). Variance (variance.json, 10 probes) is CMS shape, not template CSS:
- `blog-post-hero`: `:veg:<category>` paragraph = the banner veg badge (CMS is_banner_image_veg) → `.bph-veg`.
- body section styles: `arial` | `calibri` (dominant CMS span face), `intro` (contents_section_title:
  p margin 0, section top 40/44px), `pimg` (CMS `<p><img>` images: 320px cropped box); a first-child
  h2 drops its top padding (folded into the section padding); a CMS body h3 = 16px copy line.
- body veg badge: zero-height box growing upward (label or icon-only, is_veg without categories).
- `table` variants `plain` (no inline cell paint: 16px 24px, left head, 20px/70px last row) and `docs`
  (Google-Docs paste: 840px / 419px columns, 5pt Arial cells; scrolls < 840px — live overflows the
  article, deviation recorded); label/value cells (several <p>) get the module's grey-label/20px rules.
- `columns (fun-fact)`: CMS is_fun_fact section (label chip | text | optional image).
- `blog-more`: a claim without icon = text-only chip (`.pc-blank` keeps the indent).
- Dates render in UTC on live (21 APR, not IST 22 APR). Mixed figure + inline images in one post are
  not covered by `pimg` (whole-section style) — none in this cluster.

### Blog-post siblings, cluster blog-post-2 (8 posts, /blogs/does-* + feeling-the-love-*)
Same encoder (`blog.mjs`), no new block or variant class. One converter change, backward compatible
(cluster 1 + archetype re-encode to the same section styles): a post mixing CMS figures and inline
`<p><img>` images keeps style `pimg` when every figure carries the veg badge (counted as `vegFigs`);
`blog-post-hero.css` gives `p:has(picture):has(+ p .icon-veg)` the figure rules back inside `pimg`
(live: the badge only exists inside figures). A mixed post with an unbadged figure still warns.
Applies to does-good-day-biscuits-contain-egg (1 badged figure + 2 inline images).
Relinked 2 cluster-1 posts whose absolute links now resolve to cluster-2 pages.
- `blog-more`: a claim label is wrapped in its own `<span>` beside the icon (live `<img>` + `<span>`;
  unit-geometry measured the `<p>` box otherwise). Encoder `BLOG_CHIP_ALT=cms` (opt-in, used for this
  cluster): chip icon alt = the CMS alternativeText the live `<img>` carries (often the file name,
  e.g. `veg.png`), default stays the label. Live pimg truncation (copy after an inline image in the
  same CMS `<p>`, hidden by the 320px box on live too) → `clip-allow.json` entries (maida 4, protein 2).
- Gate: 8/8 PASS published, worst aligned 3.55 % @1440 / 2.07 % @360; archetype re-gated PASS.

### Blog-post siblings, cluster blog-post-3 (8 posts, /blogs/gym-snack-* … is-cheese-good-for-kids-*)
Same encoder (`blog.mjs`, run with `BLOG_CHIP_ALT=cms`: pick-chip icons carry the CMS alt as live,
e.g. "veg.png" — the units probe keys on it). Converter additions, backward compatible (cluster 1 +
archetype re-encode unchanged modulo sanitise entities):
- mixed post with an UNBADGED figure: style `pimg` + `fig-<n>` (n = 1-based order of the body's
  top-level image paragraphs); `blog-post-hero.js` marks that `p.fig`, which gets the figure rules
  back inside `pimg` (gym-snack-talk: figure 1 + inline image 2). Badged figures use cluster 2's rule.
- CMS `<p><br>&nbsp;</p>` spacer (live 44px, two lines; DA dropped it bare) → `<p><sub>&#8203;</sub><br>
  <sub>&#8203;</sub></p>`; `columns (fun-fact)` resets `sub` like the body.
Shared CSS fix (`blog-post-hero.css`): body lists at live metrics (measured on 2 posts): ul/ol 32px
indent + 16px bottom margin, li 4px apart (was 16px; archetype has no body list, re-gated PASS).
Probe fix: `stardust/replica/units.json` blog-pick-card build selector = cards with a shop link, as the
origin selector (rusk post: a product without MarketPlace). Clip allowance @1440 for
is-britannia-bread-vegetarian (CMS image inside the word "All"; pimg crop hides the tail as on live).

### Blog-post siblings, cluster blog-post-4 (8 posts, /blogs/is-cheese-protein-* … is-nutri-choice-sugar-free-*)
Same encoder (`blog.mjs`, `BLOG_CHIP_ALT=cms`), no block change, no new variant class (styles used:
arial, intro, pimg; `table`, `table (plain)`). One converter fix, backward compatible: the `src` guard
against a leftover archetype path now ignores the sibling's own `<main>` (cottage-cheese links to the
archetype in its related posts). Links localized against an isolated tree (tracked content + this
cluster) so no link points at another agent's undeployed page; 8 earlier posts relinked to cluster-4
targets and republished. Gate: 8/8 PASS published, worst aligned 3.6 % @1440 / 2.51 % @360 (jim-jam,
Δh 136px = offsets within the roster tolerance); protein-or-fat @360 first round font-not-loaded
(WorkSans-Bold, EDS side, timing), re-gated PASS unchanged. No clip allowance or presence exception
beyond the standard `.main-wrapper=main` entry.

### Blog-post siblings, cluster blog-post-5 (6 posts, /blogs/smart-kids-* … which-cheese-is-best-*)
Same encoder (`blog.mjs`, `BLOG_CHIP_ALT=cms`). Converter addition, backward compatible (every earlier
post re-encodes to the same table classes): a CMS table whose cells (head row too) all carry inline
`padding:24px 10px; text-align:center` → `table` variant `centered` (was mis-read as `plain`: 16px 24px
left cells, page 268px short @1440); `table.css` `.table.centered` = 24px 10px centred cells at every
width (what-to-eat-for-evening-snacks, 3 tables). Checker: `&egrave;` decoded (sanitise output).
Links to pages other agents had not yet published were kept absolute until they went live, then
localized; 6 earlier posts relinked to cluster-5 targets and republished. delivery-lint P1
`one-cta-per-p` on 2 posts = prose false positive (`<strong>` label + copy + 2 links in one CMS `<p>`;
decorateButtons only buttonizes a link that is the paragraph's whole text) — markup kept verbatim.
Gate: 6/6 PASS published, worst aligned 4.55 % @1440 (smart-kids) / 9.26 % @360 (which-cheese, docs
table scrolls < 840px as recorded for cluster 1). Clip allowance @1440 + @360 for
tasty-little-bites (intro pimg crop hides the copy after the inline image, same on live); smart-snacks
@360 first round font-not-loaded (WorkSans-Medium, EDS side, timing), re-gated PASS unchanged.
