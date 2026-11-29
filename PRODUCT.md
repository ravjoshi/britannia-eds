<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-27T07:28:00Z
  mode: offline (captured data only), replica flow
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/_crawl-log.json
    - stardust/current/pages/*.json (100 records)
    - stardust/state.json
    - stardust/.work/tmp/layouts.md
  synthesizedInputs: []
  stardustVersion: 0.46.9
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — basis: the IA and copy of the 100 captured pages (header nav, page types in `stardust/state.json`, CTA destinations).

- **Indian household shoppers and snackers** looking at Britannia's brands (Good Day, Marie Gold, Bourbon, NutriChoice, 50-50, The Laughing Cow cheese, breads, cakes, rusk). They browse the 32 product pages and leave to buy through marketplace links (Blinkit, Bigbasket, Zepto, Amazon). Nothing is sold on the site itself.
- **Health-conscious readers**, often parents. The 39 WiseBite blog posts answer label questions ("Is Cheese Gluten-Free?", "Does Good Day Biscuit Contain Salt?", "5 Smart Indian Lunch Box Ideas for School Kids").
- **Press, investors and job seekers.** These come in through News & Media, Investor Relations, Impact (sustainability reports) and Careers ("WE'RE HIRING").
- **Trade partners.** The distributor and supplier enquiry forms (`/distributor`, `/suppliers`) serve them.

## Product Purpose

This is the corporate and brand site of Britannia Industries. The home page describes it as a company "trusted in India for over a century, offering biscuits, dairy, and snacks across 80+ countries" (`pages/index.json#description`). The site presents the brand portfolio. It runs campaigns (BourbonIT, Herstore, NutriPlus, Har Pocket Ab Dustbin, Britannia A-Eye), publishes WiseBite nutrition content, and hosts corporate material: about, leadership, impact, careers, press, legal and offices.

## Positioning

The site's own copy supports these claims:

- Its heritage: "Established in Kolkata in 1892" and "130+ Years" (`pages/about-us.json#body`).
- Its scale: "operations span over 80 countries" (`pages/about-us.json#body`).
- Its self-description as "A RESPONSIBLE GLOBAL TOTAL FOODS COMPANY" (`about-us` h1).
- Its hero promises: "We care for people, resources, and the planet we share", "Every recipe is designed to make your world tastier and healthier", and "We craft experiences that excite, nourish, and inspire" (`index` hero slides).

## Capabilities and Constraints

- **Stack evidence.** The site is a Next.js pages-router app (`__NEXT_DATA__`, `/_next/static`). It uses Tailwind utility classes alongside CSS modules (`Header_*`, `Footer_*`, `Cta_*` and others). Content and media are served from a CMS at `media.britannia.co.in`.
- **Dynamic surface.** The blog listing has a search box and pagination. News & Media has tabs, search and "Load More Items..". Product pages have tabs and carousels. About has a year select for awards and leadership tabs. There are two 16-field enquiry forms (`pages/distributor.json#dynamic.forms`). Shop links go out to marketplaces.
- **Image text.** Some hero titles exist only inside images: do-not-litter, india-love-snacking, the-snack-trap, what-is-it and wisebite (`_crawl-log.json#visionCheck`). On these pages the record has no matching heading.
- **Out of capture scope.** Investor Relations (`/investors/...`) and the international site (`britannia-international.com`, the globe icon) are linked but were not captured.
- **Replica constraint.** This flow is a same-design migration. The current design is the target, and changes are allowed only through the inconsistency register.

## Brand Commitments

- **Register: `brand`.** This is a marketing and corporate FMCG site with a hero carousel, brand catalogue, campaigns and blog. Nothing sits behind a login and there are no data tables (`_brand-extraction.json#register`).
- **Identity assets.** The logo is a red arched shield with a white BRITANNIA wordmark over a yellow and green swoosh (`assets/logo.png`, 1000×333). The favicon is at `assets/favicon.ico`.
- **Observed personality:** warm, festive, Indian and family-facing. Uppercase TankerComplete shouts sit in Britannia red (#e1141e) on a cream ground (#f8f1c9). The footer is a sunshine-yellow wave (#fdd700) carrying a heart-biscuit illustration. Copy mixes punchy display lines ("EXCITING GOODNESS IN EVERY BITE", "WE MAKE Ti)NGS HAPPEN") with Hinglish campaign names ("Har Pocket Ab Dustbin"). Blog posts use a calm, explanatory register. The tone guess `playful-bright` is a heuristic, not a fact.
- **Sub-brand identity.** WiseBite is a sub-brand with its own badge (`/images/wisebite/wb_logo.svg`), a texture background (`bg_texture.svg`, 40 pages) and its own colours: red #e12726, green #81bc3f and yellow.
- **Observed anti-references.** _provenance: inferred. The site uses no gradients (census `motifs.gradients` is empty) and no dark mode. It does not use sharp corners: pills, 25–30px cards and round icon buttons are everywhere.

## Evidence on Hand

All paths are under `stardust/current/`:

- `pages/<slug>.json` for 100 pages across 15 page types, each with typed `slots`. Each page also has `pages/<slug>.html` (the rendered DOM) and `assets/screenshots/<slug>.png` (a full-page 1440 capture).
- `_computed-styles.json`: the computed-style census at 360 and 1440 (palette, type, radius, shadow and hover deltas).
- `_crawl-log.json`: discovery, favicon, `dynamicSurface` and `visionCheck` (93 ok, 7 suspect).
- `_brand-extraction.json`: the consolidated brand surface.
- `assets/logo.png` and `assets/favicon.ico`.

These items are absent, and future work must not invent them:

- **Font files.** No font binaries or `@font-face` CSS were captured. TankerComplete, the WorkSans-* faces, Gotham-*, Raleway and Chaloops are known only by name.
- **The live CSS bundle** (`/_next/static/css/*.css`). Breakpoint pixel values are therefore Tailwind defaults inferred from class prefixes.
- **Product imagery.** The "Our Brands" carousel on the home page rendered empty at capture time.
- **Investor pages.**

## Product Principles

_provenance: inferred — basis: recurring structure across the captured pages.

1. **Brand first, shop elsewhere.** Every product page ends in marketplace links rather than a cart.
2. **Every page ends in more Britannia.** Product pages close with "More Goodness for You" (32 pages). Blog posts close with "Britannia Picks" and "More to Munch On" (39 pages). WiseBite pages close with nav cards.
3. **Heritage plus responsibility.** The site repeatedly pairs "130+ Years" with Impact, sustainability reports and campaigns like Do Not Litter.
4. **Snack smart.** The WiseBite programme frames the snacking content: "Don’t just snack happy - snack smart instead!"

## Accessibility & Inclusion

_provenance: observed. 23.3% of the 2,502 captured images have empty alt text, and none use a generic alt. Several hero titles are image-only text with no DOM equivalent (visionCheck). There is no requirement beyond what the source already ships. Replica preserves the current behaviour unless an item is put in the inconsistency register.
