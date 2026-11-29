# Font licensing — www.britannia.co.in replica

The faces in this folder are the source site's own webfont files, self-hosted as captured
(stardust/replica/inconsistency-register.md R-01). Confirm each licence before relying on the
published site.

| File | Family (CSS name) | Foundry / licence | Status |
|---|---|---|---|
| Tanker-Regular.woff2 | TankerComplete | Indian Type Foundry — ITF Free Font License | redistributable; keep the licence notice |
| WorkSans-{Light,Regular,Medium,SemiBold,Bold}.woff2 | WorkSans-* | Wei Huang — SIL OFL 1.1 | redistributable |
| Raleway-{Regular,Bold}.woff2 | Raleway, Raleway-Bold | Impallari Type — SIL OFL 1.1 | redistributable |
| Chaloops.woff2 | Chaloops | commercial (ChaloopsW00, Monotype/Fonts.com web font) | **UNVERIFIED — confirm the web-embedding licence for this host** |

## Remove path (licence not confirmed)

1. Delete `Chaloops.woff2` and its `@font-face` rule in `styles/fonts.css`.
2. Stacks naming `Chaloops` (the do-not-litter pledge page only) then fall back to their next
   family; add a metric-matched fallback in `styles/styles.css` if the swap shows a shift.
