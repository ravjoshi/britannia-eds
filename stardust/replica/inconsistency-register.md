# Inconsistency register — www.britannia.co.in replica

Pure replica: the only entry is the fonts-policy licensing record (no design
delta). Everything not listed here is frozen; any design delta found by the
gate is a defect, not an improvement.

## R-01 — Self-hosted source faces: licensing to confirm (Chaloops)

- **Evidence:** live CSS serves TankerComplete, WorkSans-*, Raleway and Chaloops; the files are self-hosted as-is under stardust/prototypes/canon/fonts/ (Chaloops, Raleway used by the do-not-litter pledge page only).
- **Finding:** Chaloops is a commercial display face whose web-embedding licence for the new host is unverified (Tanker: ITF Free Font License; Work Sans, Raleway: OFL).
- **Minimal change:** none to the design — ship the captured files; deploy raises its licensing alert (fonts/LICENSING.md) so the owner confirms or swaps the licence.
- **Status:** deferred
- **Where:** pledge (do-not-litter) headings
- **Addendum (C-final):** the WiseBite sibling pages name Gotham (Book, Bold, XLight), a licensed face that was not captured; they render the Work Sans fallback until the owner licenses Gotham for the new host and its files are added to fonts/.
