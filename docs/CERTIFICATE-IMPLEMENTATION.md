# Local certificate import - 18 November 2026

Implementation and bounded final popup verification are complete locally. The candidate is ready for the coordinator's final acceptance and independent designer amendment. Preview verified at **http://127.0.0.1:4321/#credentials**. Nothing was staged, committed, pushed or deployed; HEAD remains `d69169d7ba86a9a409ecc5babc976539fbfff9ed`. Repository settings and unrelated historical, untracked and ignored files were preserved.

## Result and source facts

The six incumbent certificate records now use their authentic supplied PDFs and eight authentic records were added. All **14 original PDFs are byte-identical** to their supplied sources. There are **21 optimized full-page WebPs and 14 separate landscape card previews** under `public/assets/certificates/`. The two historical sample records remain on disk with `draft: true`. Displayed cards paginate **6+6+2** at every breakpoint.

Metadata, source paths and page counts come from [the completed planner inventory](CERTIFICATE-INVENTORY.md) and `.checkpoints/certificates-2026-11-18/planner/inventory.json`. No source PDF was edited, no new network research was needed, and no date, issuer, verification URL or award claim was inferred from a filename. Asset paths, dimensions, byte counts and SHA256 values are recorded in `implementation/asset-manifest.json`; `implementation/asset-verification.json` verifies all 14 originals and all 21 full-page geometries. These evidence paths are relative to `.checkpoints/certificates-2026-11-18/`.

| Position | Stable record/asset slug | Pages |
| --- | --- | --- |
| 1 | `plc-maintenance` (BNSP) | 2 |
| 2 | `aston-ojt` | 2 |
| 3 | `lsk-kebtke` | 2 |
| 4 | `samsung-code-kickstart-2026` | 2 |
| 5 | `autocad-industrial-2026` | 2 |
| 6 | `fnc-robot-transporter-2026` | 1 |
| 7 | `astra-honda-sdgs-future-leaders-2026` | 1 |
| 8 | `startup-101-panitia-2025` | 1 |
| 9 | `autocad-electrical-2025` | 2 |
| 10 | `technocorner-transporter-2025` | 1 |
| 11 | `data-analytics` | 1 |
| 12 | `electrical-training-2023` | 2 |
| 13 | `ic3-digital-literacy` | 1 |
| 14 | `pijar-olimpiade-siswa-cerdas-2022` | 1 |

The first three positions are pinned by user instruction. Remaining records follow newest supported certificate year, using the planner's dated entries and explicit editorial placement of year-only Astra Honda after dated 2026 entries. BNSP contains conflicting printed days across its two pages, so an exact `issuedAt` was omitted. Event-only dates were not published as issue dates. Astra Honda has no supported day/month or certain issuing legal entity, so both `issuedAt` and `issuer` remain absent. Historical `sourcePage: 3` values retain their older CV provenance and are not PDF page indices.

BNSP and AutoCAD Industrial have upright portrait front/back spread thumbnails. Every popup page retains its original full-page orientation, white margins and scan content. Landscape previews do not cut certificate information or turn text sideways. Review sheets remain at `implementation/all-21-pages.png` and `implementation/all-14-previews.png`.

## Implementation

- `src/content.config.ts` adds an optional nonempty `pages` array of existing media objects. Legacy single-image credentials and the separate sample collection remain supported.
- `HomePageV3.astro` passes pages and original PDF URLs to the existing dialog. Native card anchors open original PDFs when JavaScript is unavailable; all 14 records remain reachable through native scrolling.
- `src/scripts/v3-ui.ts` renders arbitrary 1..N pages with previous/next controls, localized live page status, localized alt text, boundary disabling and original PDF download. ArrowLeft/ArrowRight and Home/End navigate pages. Live locale changes retain the active page. Single-page records hide page controls; legacy single-image payloads retain image download.
- Existing native modal close, Escape, focus restoration, background protection and scroll locking remain intact. Per-card Glare slots and whole-unit Fade ownership remain; no AnimatedContent, About or experience-gallery behavior was added or changed.
- `src/lib/i18n.ts` supplies ID/EN PDF-download, page-status and navigation labels. `src/styles/v3.css` retains the incumbent visual system and provides responsive actions with 44px controls. The last saved amendment adds `height: auto` to `.credential-dialog img`, preserving `width: 100%`, `max-height: 72vh` and `object-fit: contain`.
- `scripts/v3-content-validation.mjs` checks local PDF/image existence, permitted asset paths, PDF extension, page data, dimensions, bilingual alt text and duplicate page paths. Focused tests cover the 14-record order, 21 pages, real PDF bytes, portrait geometry, sample retirement and uncertain-date rules; existing content/CV expectations were updated without fabricating facts.

Current authoring instructions are in [CONTENT-GUIDE.md](CONTENT-GUIDE.md). All original and generated asset names follow `{slug}.pdf`, `{slug}-page-{n}.webp` and `{slug}-preview.webp`.

## Validation and evidence scope

All paths in this section are relative to `.checkpoints/certificates-2026-11-18/implementation/`. Existing checks were reused on resume; the final CSS line did not trigger another broad test campaign.

| Scope | Result | Evidence |
| --- | --- | --- |
| Before final CSS amendment | Content validation passed; 62/62 tests; Astro check 0 errors, 0 warnings, 3 existing hints; seven-page build | `validate-content.log`, `tests.log`, `check-fixed.log`, `build-fixed.log` |
| Before final CSS amendment | Eight distinct functional/browser cases covered by initial and focused passing reports | `qa-2026-11-18T07-19-51-185Z/report.json`, `qa-2026-11-18T07-21-40-538Z/report.json`, `qa-2026-11-18T07-23-17-166Z/report.json` |
| Final saved CSS | Content validation and seven-page build completed; incumbent large-bundle advisory remains | `build-final.log` (14:38 Asia/Jakarta) |
| Final served bytes | HTML and linked CSS SHA256 match current `dist`; compiled `height:auto` rule confirmed | `final-popup-2026-11-18T07-42-26-585Z/report.json` |
| Final popup geometry | 4/4 portrait/landscape cases at 1440x900 light ID and 390x844 dark EN; eight settled page screenshots | Same final-popup report and adjacent PNGs |
| Tall desktop portrait scroll | Both BNSP pages reveal their full lower edge through trusted native wheel input; sticky close remains reachable | `portrait-scroll-2026-11-18T07-46-21-104Z/report.json` and two PNGs |

The earlier functional evidence includes all 14 original PDF and 35 image HTTP identities, exact order and 6+6+2 pagination, all 21 page mappings, multipage previous/next, a trusted PDF download matching its source hash, live ID/EN changes, keyboard focus/Tab/Escape, mobile touch, arbitrary three-page and legacy-image payloads, no-JavaScript access, 14 stable Glare slots and whole-card Fade with no Animated phase. The three-page and legacy cases use temporary DOM payloads with authentic assets; public data was never modified for fixtures. Live locale change while the native modal background was inert was invoked through the existing callback rather than trusted background input.

Do not describe the original browser run as 8/8: it passed 6/8. Preserved focused reports resolve the close-event sampling and mobile Fade/open-animation readiness failures on unchanged pre-amendment app source. The initial Astro check's four page-index type errors and its failed log remain; the runtime guard fix passed the subsequent check and build.

Final popup assertions measure the actual computed image and figure boxes, including incumbent 150px minimum figure height and padding. Images retain intrinsic aspect through `contain`; height equals the lesser of natural proportional height and 72vh, and figures add only authored padding/minimum space. Both pages of BNSP and ASTON pass next/previous, original PDF URL, native close and focus restoration, with no horizontal document/dialog overflow. Portrait content taller than the available desktop dialog uses its existing internal vertical scrollbar; the supplemental screenshots prove the entire lower edge is reachable. The portrait image is not cropped in its asset. All ten final/supplemental screenshots were visually inspected. Mobile landscape pages no longer inherit a tall portrait-sized blank frame.

The first bounded final probe also remains at `final-popup-2026-11-18T07-41-17-204Z/report.json`. It failed before dialog activation because its wait included offscreen carousel cards. Only the harness selector was corrected to wait for the target card; no app source was changed on resume. Sandbox launch attempts reported `bwrap: loopback: Failed RTM_NEWADDR: Operation not permitted`; scoped coordinator approval allowed local commands. These launch failures do not replace the successful seven-page `build-final.log` or passing browser reports.

## Exact local identity and handover

`implementation/final-evidence-index.json` records every current source and build file with byte count/SHA256, all report/log identities, screenshot hashes, eight resolved earlier cases and the final affected-case results. Its generator, `implementation/finalize-evidence.py`, only hashes existing files; it does not build, test or mutate app content. Source identity covers 241 files under `src`, `scripts`, `tests`, `public` and the existing package/Astro/TypeScript configuration; build identity covers 124 emitted files. These are local candidate identities, not Git commits.

- Source identity: `1e84db4474645d58fbae50ef21a06eb08b532de265e9acfe0063d3c8e8cf27f4`.
- Build identity: `92621daf5e7b3087d3925eedd7b1316a5ee338dfa1f48548f264a902a10699b1`.
- Verified preview: **http://127.0.0.1:4321/#credentials**. The existing preview process was reused and its actual responses checked; port 4356 was not used as evidence.
- Fresh designer inputs: eight PNGs beside the passing `final-popup` report, plus two lower-edge PNGs beside the passing `portrait-scroll` report. Independent review remains owned by `docs/CERTIFICATE-DESIGN-REVIEW.md`; coordinator owns final local acceptance/checkpoint.

Browser evidence uses local Brave Chromium with ANGLE SwiftShader. It does not establish physical-device behavior, Safari compatibility or hardware GPU performance. No new broad V8 matrix was run. There is no remaining demonstrated implementation defect; any later app change needs new scoped evidence. Leave all changes uncommitted for the user's subsequent work; no publication is authorized.
