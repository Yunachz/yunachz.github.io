# Component redesign implementation — 19 November 2026

## Released candidate

Release commit `f8430bbe7424f0750c8f75362b6cfd989935cb0a` was deployed by Pages run 44456776538. All 152 public responses match the artifact, and three production browser cases pass. [Release verification](COMPONENT-REDESIGN-RELEASE.md)

Resumed under `ctx_24df8508695a` on GPT-6.2 Sol high. The frozen application source is `a6b091fe505370b49fdc820077cbfbd54dd5ffd624e4279567c86c85f8b9040f` and its build is `e472eb96cbe2de33402f450ab2e0c88e8b5af71d4e18cbeb0874900aed654a28`. The frozen manifest records 295 application inputs and 152 matching local build and preview responses. All baseline paths outside the explicit 24-path application delta matched byte-for-byte. The source index records exact user-provided component hashes and the 27 paths in the source release. [QA](COMPONENT-REDESIGN-QA.md)

The certificate viewer now zooms full-size source pages from fit to 400% in 50-point steps. It uses one native scroll viewport for mouse drag, touch pan, scrollbars and arrow keys. It keeps the image's aspect ratio and zoom anchor, clears zoom when a new page replaces the image, and starts at the first page on reopen. Zoom keys consumed within the enlarged image leave document-page navigation intact elsewhere in the dialog. The original download remains available, and the existing native close, focus trap and focus-restoration flow is reused.

Spotlight exit now follows elapsed time even when frames are slow, while its position spring keeps a bounded step. Cards keep the user's inside-only hover policy. Keyboard focus-visible retains an independent light cue. The CV's text label participates in the existing locale updater during hydration, and the existing native PDF path remains canonical.

The sections below describe earlier phases, including the read-only audit and preliminary measurements. They preserve the status at the time of each phase.

## Earlier implementation and QA

Explicit resume restored the sole implementer task under dispatch `ctx_c754cb411b9a`. Planner/design direction was consumed before application edits. The latest user correction supersedes the earlier opaque surface: shared Spotlight cards now use a minimally adapted theme-aware translucent glass surface, with subdued grid and preserved readable text. The latest visual addition adds a restrained moving purple-to-blue light to all seven shared Spotlight surfaces, implemented as a real linear gradient under the supplied radial falloff mask; the color API is never given an invalid gradient string. Source pointer tracking, smoothing, proximity, softness, flare and edge lighting remain, with ambient/focus/touch/reduced-motion behavior. Desktop About must fit below the header at 1920×840 and 1440×900; mobile remains natural. Its coherent card and content receive one initial Fade owner, prepaint-armed with a 1000ms initial fail-open deadline; no nested entry ownership is permitted.

Initial checks passed 69 existing tests plus three new real Prism geometry tests, Astro check (zero errors/warnings, three existing hints), content validation and production build. Those results precede the latest user correction and are not final candidate acceptance. Initial screenshots and failed check logs remain under `implementation/`; no staging, commit or push has occurred. Exact source references and baseline remain unchanged. Final browser QA, mechanical detector, frozen manifest, designer/coordinator gate and release remain pending. The final user addition replaces the whole Contact surface with one shared glass SpotlightCard and one coherent Fade owner; email copy/open-mail/social links and native focus remain. The user rejected the intermediate adjacent optical/content layout. Final direction restores a centered single-column Prism above full descriptions, with a moderate 420px desktop stage and visible neighbors; strict Experience one-screen fitting was explicitly relaxed. Natural scrolling and full readable activities win over artificial fitting. No text truncation or internal scrolling is introduced.

## Baseline and ownership

HEAD is `c10e9c9a6c4a8c7c5126c67b546e8235055c9169`, on main, with empty tracked and staged diffs. `implementation/baseline.json` under `.checkpoints/component-redesign-2026-11-19/` records all 335 tracked hashes and the pre-existing untracked list. All 146 files in dist match the accepted profile-refresh build. The baseline preview listens on `http://127.0.0.1:4321/`; an attempted duplicate port override did not create a 4331 listener. Planner preserved the failed 4331 probes honestly and then reproduced the bug on the verified 4321 page.

The application editor and browser QA owner is this worker. Planner owns its plan/evidence, designer owns direction and final review, coordinator owns brief/checkpoint and the concrete release gate. No staging, commit, push, reset, stash, force, history deletion or settings change has occurred.

## Read-only source audit

The complete supplied Prism, PillNav, SpotlightCard and SpecularButton implementations in `references/` govern. They are current conversation source with recorded hashes, not fetched registry code. No license is inferred. Existing React, GSAP and Three dependencies suffice; no Tailwind installation is planned.

`HomePageV3.astro` owns body content, `PortfolioLayoutV3.astro` owns header/dialog. `v3-ui.ts` currently owns legacy navigation, coverflow, localization, native CV and certificate controls. The legacy navigation/coverflow controller regions will retire when the replacements take ownership; unrelated project, skills, theme, native modal and certificate behavior remains. Competition photo decks stay under `v7-competitions.ts`.

`v8-entry.ts` owns one document ledger; `V8EntryEnhancement.jsx` binds the actual supplied FadeContent effect to stable external targets. The observed bug precedes the ledger transition: readable SSR content is exposed below the 90% line before the first effect mounts. Planner's actual baseline `education:group:formal` proof shows visible/filter-none at top 881.67, then fading/blur after another 110px scroll. Repair must arm offscreen units before exposure, start on first real exposure, consume already-readable late-bootstrap units without rehiding, keep stable once-only keys and remove modal Fade ownership. New pagination content must settle immediately.

Prism's source has a quadratic narrow-width correction extrapolated across desktop widths; reduced motion still travels on its position spring; cancellation shares activation; capture loss and blur are unhandled; no-WebGL renders captions without imagery; RGB-only texture sampling discards transparent-logo alpha; centered cover cropping ignores per-item framing. These need bounded integration adaptations while preserving the supplied spring packing, spectrum sweep and dispersion. A real DOM image path must remain usable during failed texture load, context loss, no-WebGL and no-JavaScript conditions. Native page scrolling must remain available with `wheel=false` and pan-y touch handling.

## Skills and constraints

Loaded caveman, Orca orchestration, Impeccable context, frontend guidance and current source. This precisely pinned component extension inherits current Geist and theme tokens; no new identity tournament or unrelated layout rewrite applies. The skill's craft floor will be read immediately before UI edits. Current brief and released content override stale PRODUCT/DESIGN facts about GPA, CV flow and collection counts. User-requested optical effects override generic detector aesthetics. Final detector, actual candidate review, checks and publication evidence remain pending.

## About text regression and restoration

The user's 03:17:57 screencast is preserved as `implementation/about-text-regression.webm` with two bounded frames. Inspection confirmed a real integration regression: changing the About unit from `hero:title` and separate field/summary owners to coherent `hero:copy` removed the heading's own ledger key, while `FadeEntryRunner` only started typing when the entry element itself was a heading. The card mist was present; heading typing was inadvertently disconnected. No intentional temporary disable or deletion was requested.

The same coherent owner now starts and settles its contained heading typing clock alongside its single whole-card mist. Nested headings have no second entry ID or noise mask. Existing field/summary motion remains the whole-unit mist rather than an invented typing effect. Completion, interaction, locale change and late-bootstrap paths settle the heading through the same owner. Fresh native browser evidence must verify a growing grapheme count and one card reveal before final acceptance.

## Spotlight hover correction

The shared wrapper had enabled supplied ambient drift and inherited 80px proximity, which explained the user's outside-activation screencast. The durable video is `implementation/spotlight-outside-regression.webm`. All seven cards now explicitly use `ambient={false}` and `proximity={0}`. The actual current hit element must belong to the card before pointer lighting activates; scrolling recomputes the geometry under a stationary pointer. Focus-visible lighting remains independent for keyboard accessibility. Leaving the card fades the radial gradient and edge light out through the supplied smoothing rather than instantly removing them.
