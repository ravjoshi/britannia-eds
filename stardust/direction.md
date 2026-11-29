---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-27T07:38:09Z
  againstInput: https://www.britannia.co.in/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.britannia.co.in/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-27T07:38:09Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

## E2 link audit — scope extension repointed (2026-11-27)

Decision (hands-off): internal targets outside the fixed 100-page scope are SCOPE EXTENSION, not
capture gaps (the page scope is fixed for this run), so their links are repointed to the source
site (`https://www.britannia.co.in<path>`), never left to 404:
- `/why-snack-smart`, `/why-it-is-relevant`, `/why-it-is-impacting-us`, `/how-it-is-impacting-us`,
  `/how-can-you-implement-it` (blog-post and blog-category navigation, 44 pages)
- `/product/pure-cow-ghee`, `/product/timepass-salted-snacks`, `/product/be-you-protein-bar`,
  `/product/be-you-nutrition-bar` (home page, nav)
- `/investors/financial-performance/financial-results` (nav)
- 18 `/blogs/<post>` cards on `/blogs` whose posts are not in scope
Absolute source-host links to delivered pages were localized (29 links, 18 blog posts).
