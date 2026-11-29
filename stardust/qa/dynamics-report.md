# Dynamics parity check — https://main--ca56cd07--aemcoder.aem.live — 2026-11-27T20:53:14.095Z

Replayed 21 checks over 22 features · pass 20 · fail 1. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega-menu, mobile drawer, footer accordions | M | done | dom-count | PASS | 12 × header [aria-expanded] (min 12) |  |
| header mega-menu, mobile drawer, footer accordions | M | done | dom-count | PASS | 46 × header nav a (min 40) |  |
| header search → /search results page | S | interim | dom-count | PASS | 1 × #hdr-search input[type=search] (min 1) |  |
| header search → /search results page | S | interim | fetch-json | PASS | 200 · 100 rows · keys total,offset,limit,data,columns,:type |  |
| /news-and-media tabbed listing, title filter, Load More | L | done | dom-count | FAIL | 272 × .news-media article (min 300) |  |
| /news-and-media tabbed listing, title filter, Load More | L | done | dom-count | PASS | 1 × .nm-tabs-input (min 1) |  |
| /blogs hub, category tabs, pagination, keyword search | L | done | dom-count | PASS | 56 × .bll-card (min 50) |  |
| /blogs hub, category tabs, pagination, keyword search | L | done | dom-count | PASS | 4 × .bll-pg-btn (min 2) |  |
| /contact tab switcher | M | done | dom-count | PASS | 3 × .contact [role=tab] (min 3) |  |
| distributor enquiry form | F | scaffolded-awaiting-owner | dom-count | PASS | 16 × .partner-form input (min 16) |  |
| distributor enquiry form | F | scaffolded-awaiting-owner | dom-count | PASS | 1 × .partner-form-submit (min 1) |  |
| supplier enquiry form | F | scaffolded-awaiting-owner | dom-count | PASS | 16 × .partner-form input (min 16) |  |
| consumer feedback form (with upload) | F | scaffolded-awaiting-owner | dom-count | PASS | 28 × .contact form input (min 20) |  |
| consumer feedback form (with upload) | F | scaffolded-awaiting-owner | dom-count | PASS | 2 × .contact-form-submit (min 2) |  |
| Take the Pledge counter | A | interim | dom-count | PASS | 1 × .pledge-counter (min 1) | www.youtube.com:200×13 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 googleads.g.doubleclick.net:200×1 www.google.com:200×1 rr3---sn-a5meknd6.googlevideo.com:200×1 i.ytimg.com:200×1 www.gstatic.com:200×1 www.youtube.com:204×2 rr4---sn-a5m7lnly.googlevideo.com:200×2 jnn-pa.googleapis.com:200×1 |
| YouTube embed (autoplay) | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 3 (ok) | www.youtube.com:200×14 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 www.google.com:200×1 googleads.g.doubleclick.net:200×1 rr3---sn-a5meknd6.googlevideo.com:200×3 i.ytimg.com:200×1 www.gstatic.com:200×1 www.youtube.com:204×2 jnn-pa.googleapis.com:200×1 |
| self-hosted background cinemagraph MP4 | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.80s) |  |
| Buy now retailer links | I18N | done | dom-count | PASS | 17 × a[href*=zepto], a[href*=blinkit], a[href*=bigbasket], a[href*=amazon] (min 10) |  |
| consent management (none on source) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 4 gated host pattern(s) before consent |  |
| no uncaught exceptions on archetypes | - | done | no-page-errors | PASS | none on 11 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- Next.js page-data JSON (A) — done
- Next.js client rendering (CR) — done
- international business enquiry form (F) — scaffolded-awaiting-owner · owner: as form-distributor
- Google Tag Manager + dataLayer (T) — scaffolded-awaiting-owner · owner: enable the GTM route and rewrite the 27 class-keyed rules (martech-handoff.md)
- GA4 via GTM (T) — scaffolded-awaiting-owner · owner: property reuse on the new host
- Microsoft Clarity via GTM (T) — scaffolded-awaiting-owner · owner: keep session replay?
- Hotjar inline snippet (T) — scaffolded-awaiting-owner · owner: keep Hotjar? add as a GTM tag or contract route
