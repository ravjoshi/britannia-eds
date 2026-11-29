# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.britannia.co.in` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** none detected
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Google Consent Mode:** consent-mode calls in `tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js`. Check it with the owner before gating a route on a category.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| google-tag-manager | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-P4HP4X8` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: session replay · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- Google Tag Manager rule GA4 event supplier_form_submit — paths `Page PATH equals /suppliers` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[3] → tags tag_id 11 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_click — selectors `div.Header_shop-now__5162x > a > span.mr-2` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[4] → tags tag_id 14 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_click — selectors `div.Header_shop-now__5162x > a` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[5] → tags tag_id 14 (__gaawe)
- Google Tag Manager rule GA4 event {{Click Text}}_menu_navigation — selectors `li > a` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[6] → tags tag_id 16 (__gaawe)
- Google Tag Manager rule GA4 event search_bar_clicks — selectors `[class="search-icon Header_search-icon__BdlCS"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[7] → tags tag_id 18 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_{{Click Text}} — selectors `li > a > span.underline` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[8] → tags tag_id 20 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.facebook.com/BritanniaIndustriesLimited/` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[9] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.instagram.com/britanniasnackinc/` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[10] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.linkedin.com/company/britannia-industries-limited/` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[11] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://twitter.com/britanniaindltd` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[12] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.youtube.com/channel/UC1Qp6V_rPNEqTsD9oc-5szQ` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[13] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.facebook.com/BritanniaGoodDay` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[14] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.instagram.com/britanniagoodday_/` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[15] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://twitter.com/GoodDayCookies` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[16] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — selectors `gtm.elementUrl equals https://www.youtube.com/c/BritanniaGoodDay` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[17] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event buy_now_{{Click Text}} — selectors `[class="uppercase Cta_cta__rlphv Tab_shop-online-links__n1NxA Cta_red__xHMo2 Cta_size-small__x_l9_"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[18] → tags tag_id 34 (__gaawe)
- Google Tag Manager rule GA4 event media_and_blogs — selectors `[class="NewsCard_link-overlay__LKmOf"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[19] → tags tag_id 36 (__gaawe)
- Google Tag Manager rule GA4 event distributor_form_submit — paths `Page PATH equals /distributor` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[20] → tags tag_id 37 (__gaawe)
- Google Tag Manager rule GA4 event consumer_feedback_form_submit — selectors `[class="SubmitFeedback_submit-btn__eLOOD"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[21] → tags tag_id 38 (__gaawe)
- Google Tag Manager rule GA4 event international_business_form_submit — selectors `[class="BusinessInquiry_submit-btn__GIM31"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[22] → tags tag_id 42 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Join_the_mission — selectors `[class="EarthDay_animationButton__BGplp"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[23] → tags tag_id 44 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Join_the_mission — selectors `Click Text contains Join the Mission` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[24] → tags tag_id 44 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — selectors `#increment_btn` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[26] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — selectors `[class="EarthDay_animationButton__BGplp"]` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[27] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — selectors `Click Text contains Take the Pledge` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[28] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Annual Report 2023-24 DownloadCTA — selectors `#annualreport2023_24` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[30] → tags tag_id 63 (__gaawe)
- Google Tag Manager rule GA4 event Annual Report 2023-24 FlipBookCTA — selectors `#annualreport2023_24_flipbook` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[31] → tags tag_id 65 (__gaawe)
- Google Tag Manager data element Click Classes — selectors `Header_search-icon__BdlCS`, `NewsCard_link-overlay__LKmOf`, `SubmitFeedback_submit-btn__eLOOD`, `BusinessInquiry_submit-btn__GIM31`, `EarthDay_animationButton__BGplp`, `Tab_shop-online-links__n1NxA` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.macros[9] (__v gtm.elementClasses)
- Google Tag Manager data element Click ID — selectors `#increment_btn`, `#annualreport2023_24`, `#annualreport2023_24_flipbook` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.macros[11] (__v gtm.elementId)

## Data layer

The source pages expose `dataLayer`; keep the same global names.
Google Tag Manager (read by the model, not parsed) rules fire on data-layer pushes; the migrated pages must push the same events: `link click` (13) · `click (all elements)` (11) · `dataLayer push formSubmission` (4) · `page view (gtm.js)` (2) · `timer` (2) · `scroll depth 25/50/75/90%` (1).
Data elements read these data-layer paths: `constant G-HGDV969M3E`, `URL path (used by /suppliers, /distributor form triggers)`, `gtm.element text (event_label, menu/shop-now event names)`, `gtm.elementUrl (social links, click_url param)`, `gtm.elementClasses — Next.js CSS-module hashed class names that will not exist on EDS`, `gtm.elementId`, `analytics_storage (fed to Clarity template)`.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

- Google Tag Manager rule Google tag G-HGDV969M3E (config) — listens for `page view (gtm.js)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[0] → tags tag_id 5 (__googtag)
- Google Tag Manager rule Microsoft Clarity (custom template, projectId y5cahus0h5) — listens for `page view (gtm.js)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[0] → tags tag_id 68 (__cvt_MQDKZ)
- Google Tag Manager rule GA4 event all_clicks — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[1] → tags tag_id 7 (__gaawe)
- Google Tag Manager rule GA4 event scroll_depth — listens for `scroll depth 25/50/75/90%` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[2] → tags tag_id 9 (__gaawe)
- Google Tag Manager rule GA4 event supplier_form_submit — listens for `dataLayer push formSubmission` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[3] → tags tag_id 11 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_click — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[4] → tags tag_id 14 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_click — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[5] → tags tag_id 14 (__gaawe)
- Google Tag Manager rule GA4 event {{Click Text}}_menu_navigation — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[6] → tags tag_id 16 (__gaawe)
- Google Tag Manager rule GA4 event search_bar_clicks — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[7] → tags tag_id 18 (__gaawe)
- Google Tag Manager rule GA4 event shop_now_{{Click Text}} — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[8] → tags tag_id 20 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[9] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[10] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[11] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[12] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event footer_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[13] → tags tag_id 27 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[14] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[15] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[16] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event body_{{gtm.elementUrl}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[17] → tags tag_id 32 (__gaawe)
- Google Tag Manager rule GA4 event buy_now_{{Click Text}} — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[18] → tags tag_id 34 (__gaawe)
- Google Tag Manager rule GA4 event media_and_blogs — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[19] → tags tag_id 36 (__gaawe)
- Google Tag Manager rule GA4 event distributor_form_submit — listens for `dataLayer push formSubmission` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[20] → tags tag_id 37 (__gaawe)
- Google Tag Manager rule GA4 event consumer_feedback_form_submit — listens for `dataLayer push formSubmission` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[21] → tags tag_id 38 (__gaawe)
- Google Tag Manager rule GA4 event international_business_form_submit — listens for `dataLayer push formSubmission` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[22] → tags tag_id 42 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Join_the_mission — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[23] → tags tag_id 44 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Join_the_mission — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[24] → tags tag_id 44 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-5Sec — listens for `timer` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[25] → tags tag_id 51 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — listens for `link click` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[26] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[27] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-Take_Pledge — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[28] → tags tag_id 54 (__gaawe)
- Google Tag Manager rule GA4 event Earth-Day-10Sec — listens for `timer` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[29] → tags tag_id 59 (__gaawe)
- Google Tag Manager rule GA4 event Annual Report 2023-24 DownloadCTA — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[30] → tags tag_id 63 (__gaawe)
- Google Tag Manager rule GA4 event Annual Report 2023-24 FlipBookCTA — listens for `click (all elements)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-P4HP4X8.js — resource.rules[31] → tags tag_id 65 (__gaawe)

## Tag-manager notes (read by the model, not parsed)

**Google Tag Manager:**
- [object Object]
- [object Object]
- [object Object]
- [object Object]
- [object Object]

Confirm everything read by the model against the owner's tagging plan.
