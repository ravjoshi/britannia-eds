<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-27T07:30:00Z
  mode: offline (captured data only), replica flow — descriptive snapshot, not a target
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json (aggregate + pages[*]["1440"])
    - stardust/current/pages/*.html (Tailwind class evidence)
    - stardust/.work/tmp/modules.json
    - stardust/.work/tmp/layouts.md
  synthesizedInputs: []
  stardustVersion: 0.46.9
-->
---
name: Britannia
description: Britannia has been trusted in India for over a century, offering biscuits, dairy, and snacks across 80+ countries with a commitment to quality and taste.
colors:
  britannia-red: "#e1141e"
  britannia-red-hover: "#c8111a"
  wisebite-red: "#e12726"
  sunshine-yellow: "#fdd700"
  cream: "#fcf5d5"
  cream-ground: "#f8f1c9"
  white: "#ffffff"
  black: "#000000"
  charcoal: "#2b2b2b"
  copyright-charcoal: "#333333"
  muted-grey: "#6b6b6b"
  leaf-green: "#81bc3f"
  subnav-grey: "#ededed"
  sand-border: "#ccc7b7"
  input-border: "#d5d5d5"
typography:
  display:
    fontFamily: "TankerComplete, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "51.301px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
  display-xl:
    fontFamily: "TankerComplete, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "67.5728px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  headline:
    fontFamily: "TankerComplete, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "37.5146px"
    fontWeight: 400
    lineHeight: "40px"
    letterSpacing: "normal"
  title:
    fontFamily: "TankerComplete, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "30.3398px"
    fontWeight: 400
    lineHeight: "33.7864px"
    letterSpacing: "normal"
  article-h1:
    fontFamily: "WorkSans-Regular, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: "55.2px"
    letterSpacing: "normal"
  article-h2:
    fontFamily: "WorkSans-Medium, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: "48px"
    letterSpacing: "normal"
  card-title:
    fontFamily: "WorkSans-SemiBold, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "36px"
    letterSpacing: "normal"
  subhead:
    fontFamily: "WorkSans-Medium, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "normal"
  body:
    fontFamily: "WorkSans-Regular, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "normal"
  button:
    fontFamily: "WorkSans-SemiBold, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    letterSpacing: "normal"
rounded:
  input: "4px"
  image: "13px"
  panel: "16px"
  card-home: "25px"
  card: "30px"
  submit: "35px"
  pill: "150px"
  full: "9999px"
  circle: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.britannia-red}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "13px 60px"
  button-primary-hover:
    backgroundColor: "{colors.britannia-red-hover}"
    textColor: "{colors.white}"
  button-pill-compact:
    backgroundColor: "{colors.britannia-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "11.2px"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.britannia-red}"
    rounded: "{rounded.pill}"
    padding: "16px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.pill}"
    padding: "13.5px 27px"
  chip-active:
    backgroundColor: "{colors.britannia-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "24px"
    padding: "9px 20px"
  button-submit:
    backgroundColor: "{colors.britannia-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.submit}"
    padding: "10px 40px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.input}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
  subnav:
    backgroundColor: "{colors.subnav-grey}"
    textColor: "{colors.black}"
    height: "60px"
---

# Design System: Britannia

## Overview

**Creative North Star: "The Biscuit Tin"**

The current britannia.co.in looks like a festive biscuit tin. A warm cream ground (#f8f1c9) carries Britannia red (#e1141e) for every action and display headline, and every page ends in a sunshine-yellow wave footer (#fdd700) with a heart-shaped biscuit illustration. Display type is TankerComplete, a heavy condensed face set in uppercase and almost always in red. Running text is the Work Sans family, loaded as separate weight-named faces (WorkSans-Regular, -Medium, -SemiBold, -Bold).

Most shapes are soft: 30px cards, fully rounded 150px pill buttons and filter chips, circular icon buttons, and a "Shop Now" tab with only its left side rounded. Elevation is light. The header carries a faint 0 2px 10px shadow, product cards carry a 50px ambient glow, and buttons lift on hover with a pink (rgb(252,124,154)) drop shadow. The site has no gradients. The WiseBite sub-brand (blog plus microsite, 44 pages) changes the mood with a grey sub-nav, a texture background, and red, green and yellow colour bands.

The site runs two typographic registers. Corporate, product and campaign pages use the uppercase TankerComplete display. The 39 blog posts are set entirely in Work Sans, with mixed-case semibold headings on a red hero band.

**Key Characteristics:**
- Red-on-cream with a yellow wave footer on every page
- Uppercase condensed display (TankerComplete) for section titles
- Pills everywhere: buttons, chips and the header "Shop Now" tab (150px radius)
- 30px rounded cards and 13px rounded inline images
- Hover feedback is a soft pink drop-shadow lift, not a colour change (except the blog primary button, which darkens)
- Photography-led heroes. Several heroes carry their title baked into the image.

## Colors

The palette is warm and saturated: one dominant red, a yellow and a cream, with charcoal and black for text.

### Primary
- **Britannia Red** (#e1141e): All primary buttons, filter chips (active), the header "Shop Now" tab, TankerComplete section titles ("OUR BRANDS", "INITIATIVES"), the hero title text and red title bands on articles. Census weight 938 (background 448, text 152 and 103 as heading colour). The hover colour is #c8111a (blog CTA hover, census `aggregate.hover`).

### Secondary
- **Sunshine Yellow** (#fdd700): The footer wave (index :: `body > div > div:nth-of-type(3) > div:nth-of-type(3)`), the blog hero h1 (`text-[#FFD900]`), the article share rail and highlight chips. Weight 402.
- **WiseBite Red** (#e12726): WiseBite and blog hero bands (`bg-[#E12726]`), coloured text bands on india-love-snacking, and link hover colour. Weight 392.

### Tertiary
- **Leaf Green** (#81bc3f): WiseBite and snack-trap bands and blog card badges (`bg-[#80C242]` ×87, `bg-[#81BC3F]` ×15). Weight 140. It is outside the 8-entry brand-surface palette cap but is a family colour, also present in the logo.

### Neutral
- **Cream Ground** (#f8f1c9 / cluster #fcf5d5): The `body` background on every page, plus product "Explore the Range" and "Britannia Picks" bands.
- **White** (#ffffff): Cards, header bar, chips (inactive), the hero title tab.
- **Black** (#000000): Default text and nav links (weight 12,704).
- **Charcoal** (#2b2b2b; copyright bar #333333): Secondary text and headings (impact, news), and the footer copyright bar.
- **Muted Grey** (#6b6b6b): Blog card meta and dates (`text-[#6B6B6B]` ×194). Used for text only.
- **Sub-nav Grey** (#ededed): The WiseBite/blog sub-nav bar.
- **Sand Border** (#ccc7b7) and **Input Border** (#d5d5d5): Product gallery frames and form fields.

### Named Rules
**The Red Means Act Rule.** Every primary affordance in the census is #e1141e: buttons, chips (active), Shop Now and Submit. No other hue fills a button.

## Typography

**Display Font:** TankerComplete (no fallback declared in computed style; review uses a system sans chain)
**Body Font:** Work Sans, as weight-named faces WorkSans-Regular / -Medium / -SemiBold / -Bold
**Label/Mono Font:** none

**Character:** A loud, condensed, all-caps display face paired with a neutral grotesque. TankerComplete does the shouting and Work Sans does the explaining.

### Hierarchy
- **Display XL** (TankerComplete 400, 67.57px, line-height 101.36px, uppercase): Article h1 on the red title band (article-* pages).
- **Display** (TankerComplete 400, 51.301px, line-height 51.3–76.95px, uppercase): Section h2s ("ABOUT US", "OUR BRANDS", "Leadership") and legal/form h1s ("DISCLAIMER", "distributors" at 60px).
- **Headline** (TankerComplete 400, 37.51px, line-height 40–56.27px, uppercase): Product name h2 and "EXPLORE THE RANGE".
- **Title** (TankerComplete 400, 30.34px, line-height 33.79px, uppercase): Product/brand card h3s (88 instances on 32 pages).
- **Article H1** (Work Sans 600, 48px, line-height 55.2px): Blog post titles, yellow on red. This is the census h1 level winner.
- **Article H2** (WorkSans-Medium 600, 32px, line-height 48px): Blog section headings.
- **Card Title** (WorkSans-SemiBold 600, 24px, line-height 36px): "Britannia Picks", "More to Munch On". This is the census h2 level winner.
- **Subhead** (WorkSans-Medium 500, 16px, line-height 24px): Blog card titles. This is the census h3 level winner (464).
- **Body** (WorkSans-Regular 400, 16px, line-height 22px; 20px/32px for blog decks): Running text. The blog article column is capped at `max-w-[850px]`/`lg:max-w-[840px]`.
- **Label** (WorkSans-SemiBold 600, 18px, uppercase): Primary pill buttons.

The scale is ad-hoc: level sizes are 48 → 28.27 → 24 → 16 (ratios 1.698, 1.178, 1.5).

A few faces appear on single pages only: Gotham-Bold/Book/XLight on the-snack-trap and what-is-it, and Raleway and Chaloops on do-not-litter.

### Named Rules
**The Two Registers Rule.** TankerComplete uppercase is used on corporate, product, campaign, legal and form pages. Blog posts never use it. They stay in mixed-case Work Sans.

## Layout

The layout is full-bleed and section-stacked, with the cream body ground showing between white or coloured bands. There is a fixed white header (logo left, uppercase nav, black round search button, globe link, and a red "Shop Now" tab flush right). Blog posts use a single 840–850px column. Listings use 3-column card grids. The home page and careers use 4-up card rows.

Spacing follows Tailwind's numeric utilities. The most frequent are gap-1 (×325), mb-4 (×303), gap-4 (×245), gap-2 (×244), mt-2 (×236) and gap-8 (×142). This implies a 4px step, which is _inferred_ because the Tailwind config was not captured.

**Responsive:** The rendered classes use the Tailwind prefixes `sm:` (961), `md:` (816), `lg:` (4,299), `xl:` (16) and `2xl:` (100). The desktop header nav appears at `lg` (`Header_nav-wrap: hidden lg:flex`, `Header_mobile-menu: flex lg:hidden`). The WiseBite/blog sub-nav appears at `md` (`hidden md:flex`). The pixel values (640/768/1024/1280/1536) are Tailwind defaults and were not verified against the CSS bundle (see `extensions.sourceBreakpoints`). The container cap is not yet measured; cap-probe writes `extensions.breakpoints` later.

## Elevation & Depth

Depth comes mostly from tone, with a light layer of shadows. Surfaces are white bands on a cream ground. There are three resting shadows and one hover signature.

### Shadow Vocabulary
- **Header bar** (`box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 10px 0px`): The site header, on all 100 pages.
- **Arrow chip** (`box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 7px 0px`): Round arrow and CTA chips on home cards (48 instances).
- **Ambient card** (`box-shadow: rgba(0, 0, 0, 0.16) 0px 0px 50px 0px`): Product range and Tales cards (30 instances).
- **Pink lift (hover)** (`box-shadow: rgb(252, 124, 154) 0px 8px 8px -6.4px`): Hover state of red pills and chips (28+ instances, scales with button size).
- **Red glow (hover)** (`box-shadow: rgba(225, 20, 30, 0.25) 0px 4px 12px 0px`): Hover state of the blog primary button (78 instances).

### Named Rules
**The Flat-Until-Hover Rule.** Buttons carry no shadow at rest. Depth appears only on hover, as a pink or red glow.

## Shapes

The form language is round. The dominant radius by element count and by area is **30px** (cards and image frames, ×429). Next come the **150px** pills (buttons and chips, ×340), **50%** circles (carousel arrows and social icons, ×303), **13px** (blog inline images, ×264), **9999px** pills (×234) and **16px** (×225). There are also asymmetric radii: the header "Shop Now" tab is `150px 0 0 150px`, the hero title tab is rounded on the right only (`md:rounded-r-full`), and card tops use `25px 25px 0 0`. Form inputs are the only near-square elements (4px). The yellow footer uses an organic wave silhouette.

## Components

### Buttons
- **Shape:** Fully rounded pill (150px).
- **Primary:** Britannia red #e1141e with white text, uppercase WorkSans-SemiBold 18px, padding 13px 60px (blog "View Related Products" / "View All Blogs", 78 on 39 pages).
- **Hover / Focus:** On the blog primary, the background darkens to #c8111a with a red glow `rgba(225,20,30,0.25) 0 4px 12px`. Elsewhere ("Know more", "Read More", "VIEW ALL NEWS & MEDIA") the colour stays and a pink drop shadow `rgb(252,124,154) 0 8px 8px -6.4px` lifts the button. No focus style was captured.
- **Secondary:** White pill with red text ("START" on about-us). The hero "Know More" is a white pill with black text (`bg-white text-black rounded-full`).
- **Ghost:** White, black text, 24px radius, 9px 20px ("Share" on blog posts).
- **Submit:** Red, 35px radius, 10px 40px, WorkSans-Medium 15.38px uppercase (distributor/suppliers forms).

### Chips
- **Style:** Uppercase Work Sans 16px pills, 13.5px 27px. Inactive chips are white with #2b2b2b text and a 1px #e1141e border. The active chip is a red fill with white text (home "Our Brands" filter: Biscuits, Dairy, Snacking, Cakes, Rusk, Breads, NUTRITIOUS BARS).
- **State:** The hover state adds the pink lift shadow.

### Cards / Containers
- **Corner Style:** 30px (25px on home cards).
- **Background:** White on cream. Blog cards carry a green badge (#81bc3f).
- **Shadow Strategy:** None at rest, except product cards (ambient 50px). See Elevation.
- **Border:** None. Product gallery frames use #ccc7b7.
- **Internal Padding:** Not measured in the census.

### Inputs / Fields
- **Style:** 1px solid #d5d5d5, 4px radius, white (16 fields on distributor and suppliers).
- **Focus:** Not captured.

### Navigation
- **Header:** White bar with the header shadow. The logo sits left. Nav items are uppercase: About, Products, Impact, Investor Relations, WiseBite, Careers, News & Media, Contact. Then come a black circular search button, a globe link, and a red "Shop Now" tab with its left side rounded. Below `lg` the nav becomes a mobile menu.
- **WiseBite/Blog sub-nav:** A grey #ededed bar 60px tall, with bold uppercase items gap-20 apart: About, Blogs, India Loves Snacking, The Snack Trap ▾, The Wisebite Program ▾. The active item turns red, and hover is `text-red-500`.
- **Impact sub-nav:** PHILOSOPHY / GOVERNANCE / PEOPLE / RESOURCES / GROWTH (`Navigation_*` module, impact only).
- **Footer:** A yellow wave with the heart-biscuit illustration and a "back to Top" control. It has three link columns (Products, Explore, Contact) plus "Connect with us" (phone numbers, email, social icons), above a #333 copyright bar with Disclaimers, Privacy Policy, Terms of use and Cookie Policy.

### Hero carousel (signature)
The home page has a three-slide slick carousel of 1440×768 photo banners: SUSTAINABLE, Wholesome and Exciting. Each slide has a white tab rounded on the right, holding a red TankerComplete title, then white copy and a white "Know More" pill.

## Do's and Don'ts

### Do:
- **Do** use #e1141e for every primary action and for display titles. Hover by adding the pink lift `rgb(252,124,154) 0 8px 8px -6.4px`, or on blog CTAs by darkening to #c8111a.
- **Do** set section titles in TankerComplete uppercase (51.301px for section h2s, 30.34px for card h3s).
- **Do** keep buttons and chips as full pills (150px) and cards at 30px.
- **Do** end every page with the yellow #fdd700 wave footer and the #333 copyright bar.
- **Do** keep the cream #f8f1c9 body ground between bands.

### Don't:
- **Don't** introduce gradients. The census found none.
- **Don't** set blog-post headings in TankerComplete. That family uses mixed-case Work Sans.
- **Don't** give resting buttons a shadow. Shadow is a hover response.
- **Don't** square off controls. Only form inputs use a 4px radius.
