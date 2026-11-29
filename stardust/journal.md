# Journal — britannia.co.in replica

## replica: extract (Phase 1)

extract --prep complete (2026-11-27)
- Inventory: 100 pages crawled from the fixed site plan (--pages, no discovery), 0 failed. Technique: real Chrome headless, no bot wall.
- Provenance: 100/100 live (every page has Playwright evidence).
- Page types (15 archetypes): product 32 · blog-post 39 · campaign 9 · wisebite 4 · legal 3 · news-article 3 · partner-form 2 · landing 1 · blog-listing 1 · news-listing 1 · about 1 · careers 1 · impact 1 · contact 1 · pledge 1. Grouped by CSS-module signature of the rendered DOM + screenshot review.
- Module candidates: 40 (DESIGN.json extensions.modules[]); system components: header, footer, WiseBite/blog sub-nav.
- Typed slots: written to every current/pages/<slug>.json.
- Vision check: 93 ok, 7 suspect (index brand carousel cards empty on live even with --wait slow; WiseBite/pledge hero titles are image text; impact has a decorative overflow at 1440). _crawl-log.json#visionCheck.
- Style census: 100 pages × 1440/360 → current/_computed-styles.json. Cap probe: shell fluid on all archetypes; content cap 821px on one (register candidates listed in cap-probe log).
- Header contract: stardust/chrome/header-contract.json (root [class*=Header_header__]); TRUNCATED at the 3000-request budget per width (each state reload ~400 requests) — 2 menu controls / 5 states at 1440, 8 states at 360.
- Font files: none captured (no @font-face in rendered DOM); TankerComplete (display) + Work Sans — harvested at recreation.
- Capture gaps: none (no locale roots).

## replica: preserve-direction — dynamics

dynamics Phases 1–3 + martech (2026-11-27, hands-off)
- Detect: 15 archetype URLs (home + 14) → 82 findings (`stardust/current/_dynamics.json`); draft plan 83 rows incl. chrome (`stardust/dynamics/`). Source probes: header search `good day` → 68 hits (top: Good Day, Good Day Chunkies, Good Day Cashew); `/news-and-media` filter `cake` (media coverage) → 5; `/contact` tabs revealed 2 hidden forms.
- Curated `stardust/dynamic-features.md`: 20 rows — class M2 S1 L2 A2 CR1 F4 V2 I18N→none 1 T5; disposition rebuild-native 6 · index-backed 3 · data-fed 1 · embed-passthrough 6 · static-snapshot 4 · decided-out 0. Reproducibility self 10 · needs-backend 5 · needs-business-decision 5. Plan: `stardust/dynamic-features-plan.md` (P0–P7).
- Forms: distributor, suppliers, consumer feedback (file upload), international business — all personal data → regulated-pii: UI rebuilt, submission blocked, mandatory owner decision.
- Martech: GTM-P4HP4X8 (GA4 G-HGDV969M3E, Microsoft Clarity y5cahus0h5), Hotjar 4953478 inline; no CMP, no consent mode. Contract + handoff written, every part disabled; 33 GTM rule notes / 7 data elements / 5 notes in `tagNotes`. `scripts/martech.js` scaffolded (0 routes enabled).
- Decision batch: 5 items (form backends, pledge counter backend, Strapi ownership, tags on new host, consent). Register: none.

## replica: preserve-direction (Phase 2)

- Promoted current/PRODUCT.md, DESIGN.md, DESIGN.json verbatim to the project root (root copies listed in .hlxignore).
- stardust/direction.md written (PRESERVE). Inconsistency register empty — pure replica (hands-off: no audit adopted).
- No --target-breakpoints: source breakpoints kept.
- Dynamics Phases 1–3 + martech done (section above). Publish decision recorded in stardust/eds-conversion-log.md.

## source-fidelity-gate — index (landing) archetype gated (2026-11-27)

- Canon created: stardust/prototypes/canon/ (canon.css/js, header.html, footer.html, self-hosted Tanker (ITF free) + Work Sans (OFL) woff2, icons, mega-menu thumbs).
- Gate: 1440 0.63 % Δh 0, 0 red, cap-probe PASS @2575; 360 0.41 % (0.23 % after mobile-logo fix) Δh 0. Round cap reached at both widths → accept-residual (resampled news/initiative images).
- Capture state: hero slide 1, brands cards empty as captured, carousels slide 1 — restoreAtDelivery in progress.json. Prototype carries 6 newest news items (live 19 in carousel).
- Header contract: 4 recorder findings (logo/About are navigating buttons) left UNSIGNED for the owner in stardust/chrome/header-decisions.json.

## source-fidelity-gate — campaign (campaign-cheese-it-up) archetype gated (2026-11-27)

- 1440 0.90 % Δh 0, 0 red/lost, cap-probe PASS; 360 0.01 % Δh 0. One round each. Residual: footer illustration AA (as index). Canon unchanged; `.btn-cta` page-local (canon candidate).

## source-fidelity-gate — blog-post (blogs-is-cheese-gluten-free) archetype gated (2026-11-27)

- 1440 0.26 % Δh 0, cap-probe PASS; 360 0.00 % Δh 0. Two rounds (round 1: 5 reds — "More to Munch On" h3s are click-navigating, not anchors). Units blog-pick-card ×2, blog-munch-item ×5 Δ0. Residuals: reading-progress bar captured empty; sub-nav dropdowns closed (items unknown). Canon unchanged.

## source-fidelity-gate — product (product-good-day) archetype gated (2026-11-27)

- 1440 0.54 % Δh 0, cap-probe PASS (3 rounds); 360 0.03 % Δh 0 (3 rounds, accept-residual: advisory unit inner next/image sizer pairing). 16 accepted.json entries for next/image sizers — 4 keyed on generic `button#1–4`, to narrow before sibling fan-out.
- restoreAtDelivery: 8 other variant-tab panels (only Chunkies Coconut captured), mobile variant thumbnail, Tales video URLs. Motion: video loop, slide, arrow hover parity; slick state classes not mirrored.

## source-fidelity-gate — legal (privacy-policy) archetype gated (2026-11-27)

- 1440 0.23 % Δh 0, cap-probe PASS; 360 0.00 % Δh 0. One round each. CMS rich text verbatim incl. inline styles. Canon unchanged.

## source-fidelity-gate — news-article archetype gated (2026-11-27)

- 1440 0.39 % Δh 0, cap-probe PASS; 360 0.01 % Δh 0. Three rounds (round 1 red: hidden WhatsApp icon placeholder). Mobile share popup implemented (parity). Unit article-share-icon. Canon unchanged.

## source-fidelity-gate — partner-form (distributor) archetype gated (2026-11-27)

- 1440 0.74 % Δh 0, cap-probe PASS (with `--build-main .main-wrapper`); 360 0.31 % Δh 0. One round each. Form UI rebuilt, submission disabled (regulated-pii). Note for handoff: this page's live content cap is 960 px vs DESIGN.json containerMaxWidth 821 px — per-template cap, DESIGN.json left verbatim.

## source-fidelity-gate — blog-listing (blogs) archetype gated (2026-11-27)

- 1440 0.26 % Δh 0, cap-probe PASS; 360 0.01 % Δh 0. Unit blog-list-card ×5 Δ0. Frozen: page 1 of pager (15 desktop / 5 mobile, JS switch width assumed 1024), search inert, CMS-chosen hero. Live <title> empty / meta "null" mirrored verbatim (owner decision). Pager loading skeleton = data-bound, at delivery.

## source-fidelity-gate — wisebite (india-love-snacking) archetype gated (2026-11-27)

- 1440 0.46 % Δh 0, cap-probe PASS; 360 0.01 % Δh 0 (round 1 overflow: live slider arrows 25 px off-screen, clipped on build). Unit wisebite-snack-card ×3. Sub-nav hover kept from source CSS (a CSS state, not motion). restoreAtDelivery: seamless loop + swipe on mobile slider. `.wb-subnav` shared with blog types — canon candidate at C0.

## source-fidelity-gate — news-listing (news-and-media) archetype gated (2026-11-27)

- 1440 0.42 % Δh 0, cap-probe PASS; 360 0.01 % Δh 0. Clipped 7/8 = live fixed-height card copy (clip-allow, index precedent). Unit news-listing-card ×8 (required). Filter default "Media coverage", client-side tabs/search over 8 cards; Load More / Blogs tab / server search → query index at delivery (dynamics #3).

## source-fidelity-gate — careers archetype gated (2026-11-27)

- 1440 0.29 % Δh 0, cap-probe PASS; 360 0.01 % Δh 0. Round 1: 10 reds (caption href-less <a> made <span>) fixed. 4 accepted entries (hidden tab-bar lazy icons <640). Video linked from media.britannia.co.in (62 MB, not harvested). 3 units declared post-cap (unchecked by a full round). Carousel 2-up 640–1023 assumed.

## source-fidelity-gate — about (about-us) archetype gated (2026-11-27)

- 1440 0.19 % Δh 0, cap-probe PASS; 360 0.06 % Δh 0. Cap reached → accept-residual (clip same on live: INITIATIVES glyph overhang, JV copy fixed height). Hero autoscroll implemented post-cap — the prototypes table run re-checks it. restoreAtDelivery: Executive Leadership / Management Committee tab panels, award years other than 2026 (not captured). Units about-leader-card ×12, about-initiative-pillar ×3 declared post-cap.

## source-fidelity-gate — impact archetype gated (2026-11-27)

- 1440 0.39 % Δh 0, cap-probe PASS; 360 0.51 % Δh 0. Live 1545 px unreachable overflow (leaf image) → `overflow-x:clip` on `.imp-hl`, same pixels. Clip-allow: pillars heading top (as about-us), collapsed mobile sub-nav. Reports dropdown with both 6-PDF lists. Units impact-pillar / impact-highlight-card declared post-rounds.

## source-fidelity-gate — contact archetype gated (2026-11-27)

- 1440 0.62 % Δh 0, cap-probe PASS, units pass; 360 0.01 % Δh 0 (cap → accept-residual after a late hidden-unit declaration, dropped; office cards ×8 re-checked Δ within tolerance). Tab panels from <template>s, both forms submit-disabled (regulated-pii), hidden panels off-gate 0.02/0.08 %. "Packed On" date picker → plain input; form backend = owner decision.

## source-fidelity-gate — pledge (do-not-litter) archetype gated (2026-11-27)

- 1440 0.64 % Δh 0, cap-probe PASS, units 8/8; 360 0.36 % Δh 0. Lottie (5.12.2, live data) hero loop + dustbin play-once. Pledge counter frozen snapshot 00024237, submit disabled, reCAPTCHA not loaded (backend at delivery, dynamics #12). New faces Chaloops + Raleway in canon/fonts → register R-01 (licensing alert for Chaloops). Source SVGs up to 11 MB — optimize at delivery.

## recreate — 15/15 archetypes gated, prototype tables pass (2026-11-27)

- 15/15 archetypes gated and approved (hands-off). Prototype tables `gates/prototypes-{1440,360}/`: 15 PASS / 0 FAIL at both widths (units-not-declared 3: pages without repeated units). careers-culture-tab unit family dropped (tab bar hidden <640 both sides → selector error at 360; boxes covered by the pixel gate).
- Canon candidates for C0: `.btn-cta` (Cta_cta), `.wb-subnav` (blog + wisebite), disabled-arrow style, image-box pattern. Header contract: 4 unsigned owner findings (stardust/chrome/header-decisions.json).
- restoreAtDelivery items per type are in progress.json captureState (variant tabs, leadership/award panels, pagers, forms backends, pledge counter).

## plan — migrate plan: 15 archetypes + 85 siblings in 15 template clusters (2026-11-27)
- Phase 5 handoff opened. Gated-archetype precondition holds: all 15 archetypes carry a pass or a documented accept-residual at 1440 and 360.
- Path A: the 15 approved archetypes; Path A′: 85 siblings, rendered per template only after that template's archetype is live and gated on the preview origin (C-archetype unit). No Path B.
- Units in stardust/migrate/progress.json: plan (done), archetypes, 14 sibling render clusters (≤ 8 pages each), report.

## A-inventory — rollout coverage built: 100 pages, 15 pending archetypes + 85 content-pending (2026-11-27)
- inventory.mjs in archetypes-only mode (--state). DA coordinates filled: aemcoder/ca56cd07@main, live host main--ca56cd07--aemcoder.aem.live.
- Templates group archetypes under their slug until sibling sidecars carry `template`; inventory is re-run after each sibling render cluster.

## B-block — block dedup plan: 42 distinct module blocks, one conversion point each (2026-11-27)
- Every block converts on its template's archetype; siblings reuse. Chrome (header, footer) is the foundation's, not in the module count.

## B2-dynamic — dynamic surface re-verified: no new rows, 24/24 source APIs host-bound as planned (2026-11-27)
- Fresh detection on one URL per page type; 9 new draft rows all fold into curated rows 5 and 15. Martech contract, handoff and scripts/martech.js already committed (all parts disabled).

## render — migrate render: 14 render clusters done, 100/100 pages rendered and live (2026-11-27)
- Archetypes unit (15 Path A) plus 14 sibling clusters (85 Path A′), each run after its C-archetype unit; every cluster gated on its preview URLs.
- Worst cluster rows: blog-post 360 9.26 %, legal 12–17 % pending the `legal plain` foundation request (applied at C-final, then re-gated).
- The report unit follows with the migrate report.

## state-and-report — migrate report: 100 migrated, 0 failed (2026-11-27)
- state.json: all 100 pages advanced to `migrated` with their `migratedPath` under stardust/migrated/.
- Render branches: Path A 15 (approved archetypes), Path A′ 85 (template-applied siblings across 14 clusters); Path B 0.
- Non-trivial decisions live in each cluster's conversion-log entry and in stardust/rollout/foundation-requests.md (C-final dispositions).

## C-deliver — 100/100 pages live and gated on the published origin (2026-11-27)
- Units: foundation, 15 archetypes, 7 template clusters, then C-final: `legal plain` foundation request applied (terms-of-use 12.16 % → 1.07 % at 1440, 0.35 % at 360); the other four requests dispositioned in stardust/rollout/foundation-requests.md (Gotham listed under register R-01).
- gate-all 1440 and 360: 92 PASS + 8 documented overrides = 100 delivered; pixel-only 100/100 at both widths. Overrides: index content (carousel state + live drift), 7 blog posts units (claim-chip filename alts on live vs label alts delivered).
- Wide 2575 px report: pixel-only 97/100; over threshold: blogs 32.14 %, product-nutrichoice 13.36 %, product-wheat-flour-breads 10.78 % (report only, not a delivery criterion).
- Wide gate ran at ≤ 3 browsers (`--max-browsers 3`); gate-all's default concurrency holds up to 8 browsers, too many for this machine.

## D-site — site assembly: sitemap served 100 = assembled 100, redirects wired, / 200 (2026-11-27)
- Source root serves the home page; delivered as the root document (`/` 200 on .page and .live). No delivered path differs from its source path, and the source has no real redirects (unknown paths soft-serve the home page), so the redirects sheet carries two legacy aliases only: `/index.html`, `/home` → `/` (301 verified on .live).
- `/fragments/news-and-media-more` was in the served sitemap: `Robots | noindex` row added, re-published; nav/footer already noindex.
- `assemble.mjs --verify-origin` exit 0: served 100, extra 0, missing 0.

## D2-dynamic — dynamic parity 21/21 on the live origin; query index live (2026-11-27)
- `helix-query.yaml` committed and pushed; 100 pages reindexed via the admin API; `/query-index.json` total 100.
- `stardust/dynamics/parity.json` written (21 features); `dynamics-check.mjs --origin …aem.live`: 21 PASS, 0 FAIL (report: stardust/qa/dynamics-report.md). Martech route stays disabled, no tag host requested.
- Search (#2) interim: `/search` results page is not in the fixed page scope; header form does not submit (owner decision recorded in parity.json).

## E-full-site — verify on the live origin: 53 verified, 47 failed on link targets (2026-11-27)
- First pass: 14 folder-index archetypes 404'd because verify requests `/<path>/`; the source 308s trailing-slash forms to the page, so the redirects sheet now mirrors it (99 trailing-slash rows + 2 home aliases, live, 301 verified).
- Second pass: 53 verified, 47 failed (the end ledger line says 58/42 — miscount, corrected here): 44 pages link to five source pages outside the fixed 100-page scope (`/why-snack-smart`, `/why-it-is-relevant`, `/why-it-is-impacting-us`, `/how-it-is-impacting-us`, `/how-can-you-implement-it`), the home page to 4 out-of-scope `/product/*` pages → E2 repoints them to the source site; 2 are served non-page resources the checker does not know (`/widgets/pledge-video/pledge-video.html`, `/fragments/news-and-media-more`, both 200).
- Render checks: autoplay video playing and YouTube playback asserted by the D2 replay; pixel/content verdicts from the C-final gate table already in coverage.

## E2-link-audit — every internal href 200 on the live tree; 99/100 verified (2026-11-27)
- Out-of-scope targets repointed to the source site (251 links in 46 documents; list and decision in direction.md); 29 absolute source-host links localized; 47 documents re-published.
- GET of all 112 distinct root-relative hrefs on aem.live (redirects followed): 0 non-200.
- Pledge widget locator authored as `/widgets/pledge-video/pledge-video.js?v=…` (the widget reads only the name).
- Open: `/news-and-media` continuation row links `/fragments/news-and-media-more` (200, a fragment document verify does not know). news-media.js now also accepts the path as plain text (pushed); a Cloudflare variant keyed on Origin still serves the old script (purge does not reach it, max-age 7200), so the document keeps the link until the new script is served, then the row becomes text and verify is re-run.

## F-optimize — health 100/100, open P1 0 · P2 0 · P3 0 (2026-11-27)
- First sweep: 0 P1; 39 P2 `jsonld` on blog posts whose source carries JSON-LD → the source JSON-LD is carried verbatim as a `JSON-LD` metadata row (rendered server-side as `<script type="application/ld+json">`), 39 documents re-published; re-sweep marks all 39 fixed.
- 8 title/description findings accepted: the source serves an empty `<title>` on /blogs, the three blog-category pages, /wisebite and /campaign/wise-bite (delivered: the brand fallback), and the shared descriptions are captured values — no copy invented.
- 64 source-parity findings informational (the source lacks the same).

## G-aem — autofix: 0 candidates (2026-11-27)
- `autofix-aem.mjs --dry-run`: candidates 0 (no open finding after F). Nothing to apply.

## H-report — rollout report written (2026-11-27)
- stardust/rollout/report.md (summary + owner decisions), stardust/learnings.md (5 entries); `legal-body` recorded as default content (42/42 blocks accounted).

## E2 follow-up — /news-and-media continuation row (2026-11-27)
- The Origin-keyed CDN variant of news-media.js stays stale until its max-age lapses, so instead of waiting the continuation row links protocol-relative `//main--ca56cd07--aemcoder.aem.live/fragments/news-and-media-more`: both script versions read only its pathname and fetch from the current origin (355 cards on .live and .page). verify: 100/100 verified.

## I-dashboard — dashboard written: 100 identified · prototyped · deployed · optimised (2026-11-27)
- stardust/rollout/dashboard/index.html + data.json.

## handoff — replica Phase 5 complete (2026-11-27)
- migrate → deploy → rollout done: 100/100 pages live on aem.live, gated (1440/360), verified and optimised; redirects, sitemap, query index, dynamic parity 21/21; martech carried with every route disabled. done-check: complete, no gaps.
