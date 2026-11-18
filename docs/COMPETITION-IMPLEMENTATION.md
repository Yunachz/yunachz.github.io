# Local competition import - 18 November 2026

Implementation and focused browser verification are complete locally. The verified preview is **http://127.0.0.1:4321/#competitions**. Coordinator acceptance and the independent final copy-capture amendment remain separate from this implementation handover. No staging, commit, push, deployment, repository settings change, reset, clean or stash occurred; HEAD remains `d69169d7ba86a9a409ecc5babc976539fbfff9ed`.

## Published content and assets

Exactly three real records now replace the four displayed dummy entries:

| Order | Record | Published outcome | Ordered deck |
| --- | --- | --- | --- |
| 10 | `astra-honda-sdgs-future-leaders-2026` | Juara 1 Regional / Regional First Place | Outdoor group, solar-assisted dryer concept render, award certificate |
| 20 | `fnc-robot-transporter-2026` | Participant; no award per user | Two gripper robots, team at venue, participant certificate |
| 30 | `technocorner-transporter-2025` | Participant; no award per user | Robot arena scene, outdoor team, participant certificate |

The exact ID/EN titles, status, descriptions and alt text come from [the completed planner inventory](COMPETITION-INVENTORY.md) and `.checkpoints/competitions-2026-11-18/planner/inventory.json`. Astra's supplied certificate independently prints **Tim Terbaik 1** and **Tingkat Regional**, supporting the user's regional first-place statement. No date, personal team role, robot specification, finalist placement or measured result was invented. The Astra rendering is described as a concept, not a built/tested device. Technocorner retains the certificate-supported Transporter title; its circular arena photo is generic scene documentation, not proof of a sumo entry or ownership of a pictured robot.

Nine descriptive WebP files were created under `public/assets/competitions/`, retaining every source's intrinsic dimensions and full image content. The three certificates and labeled Astra diagram use lossless WebP and `fit: contain`; five photographs retain the incumbent `cover` fit. No source PNG was modified or resized. Source hashes were checked against planner facts before import and again afterward. The input total is 8,712,516 bytes; optimized output totals 2,140,804 bytes. All nine source/output SHA256 values, dimensions, names, compression choices and explicit deck positions appear in `implementation/asset-manifest.json` under `.checkpoints/competitions-2026-11-18/`.

The four `example-*` JSON records and all historical assets remain on disk. Only their `draft` flags changed to `true`; a reverse-projection hash check confirms their remaining contents match the planner's original snapshot. The three real records use `draft: false`, `isDummy: false`; no example badges appear. The old ID/EN section introduction also described four sample entries. Visual review caught that leftover text, and only the two `competitions.intro` translations were replaced with truthful real-competition copy.

## App changes

- `CompetitionSection.astro` keeps the current three-record chunker and alternating layout. Pagination is server-visible for any nonempty collection; the first previous button is natively disabled and next is disabled when there is only one page. Current status is `Halaman 1 dari 1` / `Page 1 of 1`, with both native arrows disabled even without JavaScript.
- `src/scripts/v7-competitions.ts` changes only the enhancement visibility condition from hiding one-page pagination to hiding empty pagination. Existing page calculation, native boundary disabling, photo-deck clicks/arrow keys, rapid retargeting, reduced motion and lifecycle handling remain unchanged. `src/lib/competition-state.mjs` is byte-identical to the accepted certificate baseline.
- Competition photo schema adds optional `fit: cover | contain`, with `cover` as the existing rendering fallback. The template passes `--photo-fit` and the competition image rule reads it. Certificates and the labeled concept render stay complete inside the incumbent frame; photographs keep their existing fit. No new animation engine, winner pill or layout redesign was introduced.
- The validator removes the obsolete published-four-dummy ID/count requirement and the rule forcing dummy drafts to publish. It still checks every draft fixture, localized copy, positive image dimensions, local assets, outcome, fit and dummy placeholder rules. Published real records must use real `photo` media. Future real records and arbitrary draft fixture IDs remain valid.
- Existing dummy tests now validate their archived state. `tests/competition-import.test.mjs` verifies the requested three-record order/outcomes and real media, then adds a temporary seven-record fixture proving future pagination remains **3+3+1**. No production validator permanently limits the collection to three entries.
- `docs/CONTENT-GUIDE.md` adds current competition authoring guidance while retaining the completed certificate instructions. Existing whole-unit Fade owners on media/copy remain intact, with no Animated phase. About, experience gallery, certificate data/assets/viewer and unrelated source files were preserved.

Disabled pagination uses native `disabled` semantics; no redundant `aria-disabled` attribute or new pointer-event rule was added. Existing 44x44px buttons, opacity and styling remain. The source retains the established Geist typography, palette, status hierarchy, deck controls and responsive behavior.

## Checks and exact evidence scope

Paths in this section are relative to `.checkpoints/competitions-2026-11-18/implementation/`.

| Check | Result | Evidence |
| --- | --- | --- |
| Required content validation | Passed: three published competitions plus unchanged portfolio collections | `validate-content.log` |
| Required tests | **64/64 passed** | `tests.log` |
| Astro check | **0 errors, 0 warnings, 3 existing hints** | `check.log` |
| Initial build | Seven pages; exit 0 | `build.log`, `check-results.json` |
| Initial focused browser suite | **6/7 passed**, failed report preserved | `qa-2026-11-18T08-40-32-702Z/report.json` |
| Failed deck case rerun | **1/1 passed** on unchanged app source | `qa-2026-11-18T08-42-43-823Z/report.json` |
| Two-string introduction amendment | Seven-page rebuild; exit 0 | `build-copy-fixed.log` |
| Final introduction/locale/artifact verification | **2/2 passed**, four fresh desktop/mobile ID/EN captures | `qa-copy-2026-11-18T08-47-30-389Z/report.json` |

The required content/tests/check/build ran once after import. The only subsequent app amendment changed the two stale introduction strings. Its rebuild includes content validation through the existing prebuild command; its bounded browser probe verifies final served bytes, both translations, live locale changes, exactly three rows, visible localized 1of1, disabled controls and no horizontal overflow. The 64 tests and original seven distinct functional cases precede that two-string amendment; they were reused because deck, pagination, assets and validation logic did not change. No broad V8 or certificate campaign was repeated.

The original seven functional cases cover:

1. Served HTML/CSS/JS identity and all nine optimized image HTTP SHA256 matches.
2. Astra/FNC/Technocorner order, real bilingual titles, zero example badges, one visible page, localized status, both native disabled arrows, no mouse/keyboard activation, no focus on disabled controls and preserved 44px geometry.
3. All nine active photo URL/dimension/alt/fit mappings, exactly one active accessible photo per deck, two complete 1-2-3-1 cycles per event, previous/next symmetry, ArrowLeft/ArrowRight, Enter/Space, rapid mixed input, live locale changes on the current photo, observed `out`/`in`/`idle` phases, real Fade SVG ownership and no Animated phase.
4. Existing layout and real copy at 768x1024 with no document overflow.
5. Dark English 390x844 reduced-motion touch interaction across all three decks; flattened poses, immediate switching and native disabled pagination.
6. No-JavaScript real entries, first-photo fallback, localized server status and visible disabled one-page pagination.
7. No unexpected browser console errors and a retained certificate smoke count of **14 cards, 21 pages, 6+6+2**.

Do not describe the initial browser report as 7/7. Its deck case failed because the CDP harness sent Enter without the native text event needed for activation. Arrow navigation worked, while Enter left the index at zero. The correction supplies proper Enter/Space text and Space key code, asserts the native photo button retains focus, then reruns only that failed case. All three decks subsequently pass their complete loops, rapid input, native keys and photo mappings without an app fix. The first failed report remains intact.

Visual review opened all nine generated assets and the desktop, tablet and mobile captures, including all three certificate layers. The original screenshots still show the stale introduction where it was previously visible; they remain historical proof of unchanged deck/layout behavior. The four `qa-copy` captures show the final corrected introduction in both languages at 1440x900 light and 390x844 dark. Review sheets summarize existing captures only; raw screenshots and their original hashes remain unchanged.

The one-time scoped Impeccable detector returned exit 2 for the incumbent Geist-font warning, retained in `impeccable-detect.json`. It found no new competition-specific structural issue. Typography was deliberately preserved under the user's no-redesign instruction. The existing large-bundle build advisory also remains. Sandbox launches sometimes failed before execution with `bwrap: loopback: Failed RTM_NEWADDR: Operation not permitted`; coordinator-approved escalated local commands completed the recorded checks.

## Final candidate and preservation

- Final source identity: **`19644097220bd6e0d1213148248afbfadb3de8b895f967ea9f0bc9c78394f4a2`**, covering 254 source/public/config/test files.
- Final build identity: **`4485f441dffda9906bf5169463dd5a26ca3cc30c3bb414e241417b830e3580c6`**, covering 133 emitted files.
- Actual verified preview: **http://127.0.0.1:4321/#competitions**. The existing preview was reused and its responses were compared to final `dist` bytes.
- `implementation/final-evidence-index.json` indexes current source/build file hashes, logs, all three raw browser reports, resolved distinct cases, screenshot hashes and original/output mappings. `finalize-evidence.py` hashes and verifies existing files; it does not rebuild or replay tests.

Preservation compares against the completed certificate task's exact source manifest: **230 unrelated baseline files are byte-identical**. This includes certificate records, samples, all 14 PDFs/35 images, native viewer, Glare enhancement, About/gallery and the photo animation engine. Additional projection checks prove the shared stylesheet changes only the competition fit expression, the schema changes only optional competition fit, and i18n changes only the two competition introduction strings. Existing certificate fields, `height:auto`, translations and behavior are retained. Shared validator/test edits are scoped to the competition rules; all existing certificate tests still pass.

Designer inputs are the original tablet/mobile/certificate captures, the nine passing focused desktop photo captures and the four final copy captures. The independent designer owns `docs/COMPETITION-DESIGN-REVIEW.md`; the coordinator owns final acceptance/checkpoint. Native disabled semantics and real-photo `cover` versus certificate/diagram `contain` are established by source and the runtime reports if older review wording differs.

Evidence uses local Brave Chromium with ANGLE SwiftShader, not Safari, physical hardware or a hardware-GPU performance run. No implementation blocker remains. Keep all work local and uncommitted for the user's next revision; no publication is authorized.
