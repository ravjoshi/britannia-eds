# Sibling cluster brief (migrate render + C-deliver cluster, replica rollout, hands-off)

You deliver the SIBLING pages of ONE template whose archetype is already live and gated on the preview origin.
Project root /workspace/ca56cd07 (aem-boilerplate; origin github.com/aemcoder/ca56cd07, branch main). Work
unattended; never ask questions. Read AGENTS.md and then `stardust/rollout/briefs/archetype.md` — every rule,
path, credential rule, limit and DA coordinate there applies to you too (frozen foundation, commit only your files
with `git pull --rebase` + push, never `git stash`, run-bg for long commands, one browser of your own, presence.json
entry per gated slug, no token handling). Other agents work on other templates in parallel.

## Inputs (from the spawn message: template, archetype slug, sibling slugs)
- The archetype's DELIVERED encoder: its `content/<path>.html`, its blocks under `blocks/`, its notes in
  `stardust/eds-conversion-log.md` and `stardust/eds-schema/<archetype>.json`. REUSE these blocks; never fork a
  block per page. A per-page difference becomes a block VARIANT class (record with `migrate.mjs variant`).
- Per sibling: `stardust/current/pages/<slug>.json` + `.html` (verbatim content), live URL in `stardust/state.json`.
- Docs by section only: `replica/reference/handoff-contract.md` § 1 (sibling tier rows 1–9 + Acceptance),
  `migrate/reference/fidelity-tiers.md` § Sibling variance probe / § Content-count acceptance.

## Steps
1. Variance probe once: `node stardust/scripts/replica/sibling-variance.mjs <archetype live url> <sibling urls…>
   --probe <name>=<archetype block-section selector on the SOURCE> … --width 1440` via run-bg; save its JSON under
   `stardust/.work/rollout/<template>/variance.json`.
2. Render each sibling (migrate render units; the main agent records units, you just do the work): author the sibling's
   rendered HTML by forking the archetype's migrated HTML (`stardust/migrated/<archetype path>/index.html`) with
   this page's content from the capture, written to `stardust/.work/rollout/<template>/src/<slug>.html`; then
   `node stardust/scripts/stardust/state.mjs advance <slugs…> --to directed` and
   `node stardust/scripts/migrate/migrate.mjs render <slugs…> --archetype <slug>=<archetype> --source <slug>=<file>
   --canon-css stardust/prototypes/canon/canon.css`; then `migrate.mjs modules <slug> <ids…>` and the sidecar fields
   (`template` = archetype slug). Content verbatim; every deviation → `migrate.mjs deviation`.
3. Convert each sibling to `content/<path>.html` with the archetype's encoder and the same per-page chain as the
   archetype brief (localize-links, davids-model-lint, delivery-lint, media upload `--scope <template>`,
   media-reconcile, sanitise, block-roundtrip --ew on any block you touched). Write the DA paths, one per line, to
   `stardust/rollout/units/<template>.paths` and deploy with the brief's deploy-batch command (publishes).
4. Coverage: `update-coverage.mjs <slug> --status deployed --url <preview url>` per page.
5. Gate row for every sibling, published regime: presence.json entries for your slugs, then
   `gate-all.mjs --only <your slugs comma-joined> --eds-host main--ca56cd07--aemcoder.aem.page --width 1440
   --max-browsers 1` via run-bg, then 360. Same bar and three-round cap as the archetype; fix in the shared
   block only when the archetype's row stays passing (re-gate the archetype with `--only <archetype>` after any
   block change), otherwise a variant class.
6. `node stardust/scripts/replica/gate-evidence.mjs --slug <slug>…` and `migrate.mjs gate <slug> content-fidelity
   --evidence "<one line>"` per sibling; `foundation-freeze.mjs check` exit 0.

## Hand back (short!)
Line 1, exactly: `<template>: pages n/n live, blocks k, gate 1440 x% / 360 y%, requests r` (x/y = the worst
sibling's aligned pixel %), then line 2: `render: rendered N, unchanged N, refused N` (the driver's totals), then
≤ 5 lines: failing slugs with numbers, residuals, foundation requests filed. Nothing else.
