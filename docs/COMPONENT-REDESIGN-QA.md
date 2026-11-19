# Component redesign QA

The candidate and exact input hashes are indexed in [the source record](COMPONENT-REDESIGN-SOURCE-INDEX.json). Local evidence lives under `.checkpoints/component-redesign-2026-11-19/`. Browser tests drove the site's real entry points with Chromium CDP input and observed ledger events without forcing any phase.

## Checks

- Content validation reports five projects, ten skills, seven software apps, six experiences, four education entries, 14 certificates and three competitions. The native preservation case also checks 21 certificate pages, nine competition photos and four skill groups.
- Unit suite covers 72 tests, including Prism sizing, packing and wrap continuity. Astro check reports zero errors, zero warnings and three established deprecation hints. The production build emits seven routes and reports the existing bundle-size advisory.
- The freeze verified every one of 152 build files against the running preview. Baseline assets and data outside the scoped application delta stayed byte-identical, including both old CVs, the original English CV, ASTON photograph, research logo and collection imagery.
- The Impeccable detector ran once on the finished UI and reported one advisory for an easing curve in the supplied PillNav. The requested component motion takes precedence.

## Reproduced failures

- The baseline Education card first appeared readable at 881.67px in a 900px viewport. A further 110px scroll added 1.57px blur. The planner's original video, frames and native reproduction are under `planner/`. Candidate tests expose the same card and heading 18px at a time, then assert one reveal on forward and reverse scroll.
- The saved initial matrix retains four failures. The resume probe showed that the pre-hydration optic is intentionally hidden while the native image stack is visible. Updated tests first scroll to that visible content, then wait for optics to become reachable. A subsequent slow 150px mouse drag on desktop released short of the packing midpoint, so the corrected travel starts inside the real active image and crosses the midpoint.
- The original Spotlight probe showed that time capped per frame could stretch the exit glow under load. The updated source uses elapsed time for the exit. The first rerun's incorrect Competition card selector and its failed report are retained.
- Early About fit tests measured the entire lanyard host, which includes transparent canvas and hanging strap space behind the header. The current probe measures the projected portrait polygon or actual fallback photograph, plus the card, heading, facts and buttons. It records late bootstrap fail-open separately from real heading typing.

## Browser scope

The matrix covers desktop, tablet, 390px and 320px layouts, Indonesian and English, light and dark, reduced motion, no WebGL, context loss, and no JavaScript. It exercises the centered Prism, successive captions, trusted key/mouse/touch input, vertical scrolling, header scroll tracking and history, native CV and certificate dialogs, the original CV download hash, and intact Competition photo controls. Dedicated 1440px and 390px cases test certificate zoom with real mouse and touch pan, keyboard pan, reset, page change, tab wrapping and focus restoration.

The frozen build is covered by these final reports. The full matrix retains its two failed harness assertions.

| Evidence directory | Result |
| --- | --- |
| `implementation/qa-final-2026-11-19T03-58-19-875Z/` | 17 of 19 passed, including all seven light-theme Spotlight boundaries, mobile carousel and reduced-motion, native no-WebGL and no-JavaScript fallbacks. |
| `implementation/qa-final-2026-11-19T04-04-02-998Z/` | Both previously failed cases passed after the mouse release was separated from inertial travel and the native click waited for a real hit target. Includes the centered ASTON image and white research card. |
| `implementation/qa-addendum-2026-11-19T04-02-42-480Z/` | Four of four passed. The About cards end at y=736.44px in the 1440×900 English light viewport and y=716px in the 1920×840 Indonesian dark viewport. Both portraits and all text and actions fit under the 73px header. Each heading visibly types during one card reveal. The other two cases test certificate zoom on desktop and mobile. |
| `release/local-optics-2026-11-19T04-08-51-900Z/` | Two of two passed. All six Indonesian Experience records synchronize complete content below the centered carousel, with real ASTON imagery when one GPU texture upload throws. The English CV hash, Contact clipboard action and mail/social destinations pass. |

Evidence uses desktop Chromium with SwiftShader. Safari, a physical touch device and hardware GPU performance remain unverified.
