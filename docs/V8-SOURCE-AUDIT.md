# V8 source audit — 2026-11-13

Planning evidence only. No application source edits, installation, build, commit or deployment occurred in this worker. The contract is [V8-REVISION-BRIEF.md](./V8-REVISION-BRIEF.md); integration decisions are in [V8-PLAN.md](./V8-PLAN.md).

## Exact registry provenance

All four requested **JS-CSS** payloads were retrieved successfully using normal HTTP. An initial sandboxed urllib attempt returned HTTP 403 for all four. The escalated retry used the same URLs with `User-Agent: Mozilla/5.0` and `Accept: application/json`; all returned HTTP 200 on 2026-11-13 around 07:34:48–07:34:52 UTC. This is a successful download, **not an installation**. The nonzero initial result is retained as a diagnostic, not relabelled as success.

Files are under `../.checkpoints/v8-2026-11-13/planner/registry/`. Each component directory contains the original JSON bytes, extracted original source, `retrieval.json`, `dependencies.json`, and `LICENSE.md`. The JSON hashes identify the audited versions; registry URLs are mutable.

| Component / exact URL | JSON bytes | JSON SHA-256 | Declared runtime dependencies |
| --- | ---: | --- | --- |
| [SwarmCursor-JS-CSS](https://reactbits.dev/r/SwarmCursor-JS-CSS.json) | 35,469 | `a86eed8f6d8f668ad85be61308e9a8d9f574b66c4c58af53c736057b30f0f92f` | none |
| [FadeContent-JS-CSS](https://reactbits.dev/r/FadeContent-JS-CSS.json) | 13,116 | `3e769633afec5b4ad217390f27c778ac87a05d0c54e4d46adf77d5e745ad490a` | `gsap@^3.13.0` |
| [AnimatedContent-JS-CSS](https://reactbits.dev/r/AnimatedContent-JS-CSS.json) | 6,541 | `2f07597b8ba28e90251607176d7eabd5fbb508c3876ddfda4bd9606cf70372e9` | `gsap@^3.13.0` |
| [DotGrid-JS-CSS](https://reactbits.dev/r/DotGrid-JS-CSS.json) | 23,382 | `c246dcd52a779f03ec95bdb4c1e0ee21f5776dc4dfe64f9bb85fa83459db9d7b` | none |

All four declare empty `registryDependencies`. No dev dependency is declared. Swarm and DotGrid import React plus their own CSS; neither needs Three, R3F, Rapier, OGL or GSAP. Fade and Animated import `gsap` and `gsap/ScrollTrigger`; no separate ScrollTrigger package or `@gsap/react` package is required. Existing React/DOM and Astro integration satisfy their framework imports.

| Extracted file | SHA-256 |
| --- | --- |
| SwarmCursor.jsx | `f39896ceab6cf5875e8d8a49b4adfe4c2b1287a3b2524a8f691b84c98ab7e3bf` |
| SwarmCursor.css | `8f067be244f772c9f0bb329a9204a1ea48a9db903c218d487386d8f276b89613` |
| FadeContent.jsx | `8311fcc4f3172ce66d7e0017ccdce19c8bf58c2a286425e974cd16820f8edb82` |
| AnimatedContent.jsx | `f18acb24614948733f8351479f03a06d3052ddacfb291e4cbaccead58499bab2` |
| DotGrid.jsx | `66f50ebc070bb3d02eb46b8b1b58334c3ce513da160d97e6a8a96fbf9ad3909f` |
| DotGrid.css | `41da475e62d101909c5f958569214c38cf20441223059d07a3e56b4e9a176a51` |

The registry items do not embed a license. The [official React Bits license](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) was separately downloaded and saved verbatim: 2,060 bytes, SHA-256 `4bdd1fa59a6b7d5954bc3b213dbc34e455c635a94bbcecf9293553797d0fad02`. It identifies **MIT + Commons Clause License Condition v1.0**, copyright 2026 David Haz. Do not label these files plain MIT or remove the notice. This records upstream provenance, without asserting an unverified source-to-commit equivalence. Official repository main observed during retrieval was `9d9c687dc4f55b23539aa5417b703078047efa74`; the payload hashes, rather than that moving branch, pin the registry versions.

The official [full index](https://reactbits.dev/llms.txt), all four official component documentation pages, [Astro React integration guidance](https://docs.astro.build/en/guides/integrations-guide/react/) and [GSAP React guidance](https://gsap.com/resources/React/) were consulted. Downloaded primary documents and their HTTP/hash metadata are in `planner/primary/`. The index names all four effects. No missing registry resource remains.

## SwarmCursor: verified API and behavior

Every requested prop exists: `count`, `size`, `spread`, `swirl`, `clickEffect`. Requested values fit its clamps: count 1–2,000; size 0.5–16; spread 20–400; swirl 0–1. The exact values 800 / 2.6 / 90 / 0.6 / `burst` require no API translation.

Additional verified props include `color`, `accentColor`, `lightMode`, `enabled`, `intro`, `targets`, `hideCursor`, `dpr`, `children`, `className`, `style`. `lightMode` alone selects dark ink, **not blue**. Set the actual two color props for the requested light appearance. Its shader uses `mix(uColor, uAccent, vTint)`; tint depends on velocity, click flash and wave. Thus the native blue gradient is a dynamic particle/streak color mixture, not a CSS gradient painted over a canvas. Dark defaults produce white for both uniforms.

It renders a relative 100%-sized wrapper with `overflow:hidden`, an absolute pointer-inert WebGL2 canvas and an optional content wrapper. Never place the free-drag lanyard beneath this overflow owner. It reads its container's `clientWidth/clientHeight`, uses ResizeObserver and caps DPR at 2. Its simulation and instanced WebGL shaders are the actual effect and must remain intact.

Upstream listeners attach to **window** for pointer move/down/up/cancel and to the document root for pointer leave. `locate()` bounds-checks its container; `findTarget()` additionally requires the hovered element to be a descendant of that container. A decorative sibling canvas therefore needs the narrowly documented external interaction-root adaptation to retain CTA perimeter attraction. Passing `targets` alone cannot make sibling CTA targets work.

Upstream continuously animates when enabled, visible and not reduced; its default idle mode roams. IntersectionObserver stops on the next frame; hidden-document work stops on the next frame, and visibility restoration wakes it. `enabled=false` clears rendering and stops after that frame; it is not a preserve-frame pause API. Reduced motion is captured **once at mount**, not subscribed live. No dialog, coarse-pointer or BFCache-specific handling exists. There is no public completion callback or imperative pause handle. Cleanup removes listeners/observers, cancels its rAF, deletes buffers/VAO/program and requests context loss. Shader/WebGL failure returns without content removal, but partial allocation failures require defensive cleanup in the integration.

## DotGrid: verified API and behavior

All requested properties exist, including the newer physical parameters `strength`, `bounce`, `tension`, `swell`, `stretch`, `glow`, `shape`, `fade`, `intro`. `gap=18` is spacing **between** 5px dots: the upstream grid pitch is 23px. Keep `baseColor="#3a3446"` and `activeColor="#ffffff"` in both themes. Its parser accepts 3/6-digit hex, not arbitrary CSS variables or `rgba()` strings.

Additional verified controls: `paused`, `mouseInteraction`, `clickShock`, `opacity`, `dpr`, `className`, `style`. Its own opacity defaults to 1; leave it there. `fade=0` disables its shader's four-edge attenuation. The boundary treatment belongs on the outside decorative container.

It uses a relative 100%-sized div, absolute pointer-inert WebGL2 canvas, ResizeObserver, IntersectionObserver and a demand-driven rAF that stops after intro/shocks/springs/pointer presence settle. Native intro radiates outward with back-out scale, about 1.6 seconds before the intro is considered settled. It listens on window for pointer move/down/out and blur. Click shocks are capped at six. Its native spring, coupling and shock calculations must be retained.

`paused` gates frame/wake, with prop refresh drawing one frame. Pointer handlers still mutate state while paused unless explicitly gated; it is not sufficient by itself for dialog/drag exclusion. `clickShock` is live through settings, but its prop alone is not in the refresh effect dependencies. Reduced motion is again a mount-time constant. Native reduced mode suppresses drive/shock/intro/swell/stretch, but is not a complete live-change/static-reset policy. Visibility change cancels current rAF; frame/wake themselves do not check `document.hidden`, so a hidden resize can requeue work upstream. Pauses do not freeze wall-clock intro/shock ages. Cleanup deletes the main buffers/VAO/program and removes listeners/observers; the shader handles attached during creation are not explicitly deleted. Context loss/recovery and BFCache are not owned upstream.

## FadeContent: verified API and callback semantics

Requested `effect="mist"`, `duration=1.8`, `ease="power2.out"`, `stagger=.1`, `threshold=.1` all exist. Numeric duration values above 10 are interpreted as milliseconds; 1.8 is seconds. Mist uses an actual SVG turbulence/composite filter plus a decreasing blur; it does not use a simple opacity imitation. Its SVG filter nodes are appended to document.body and removed on settle/cleanup.

Verified controls: `trigger="scroll"|"mount"`, `once` (default true), `container`, `delay`, `initialOpacity`, `staggerFrom`, `onStart`, `onComplete`, exit/scrub/disappearance controls. Callback references update without rebuilding the animation. When `stagger>0`, **direct element children** become targets; otherwise the wrapper is targeted. The GSAP timeline's `onComplete` runs after the last staggered child. It calls the supplied callback **before** its own settle function removes masks. Start the next phase in a generation-checked microtask after this callback, rather than assuming cleanup has already happened.

The default scroll threshold is a viewport start line (`top - viewportHeight*(1-threshold)`), not an IntersectionObserver area ratio. Fade also clamps its start near the document end. `trigger="mount"` bypasses its internal scroll trigger; the shared controller must then own eligibility. Reduced motion calls onComplete immediately without creating a mask. It reads the preference only at effect creation. Cleanup kills follow tween, reverts its GSAP context and removes all masks.

Its returned wrapper has inline `visibility:hidden` even in server output. Direct unmodified SSR use would hide no-JS children. The external-target bridge in the plan avoids putting public SSR content under that wrapper and explicitly restores owned visibility/filter state on errors.

## AnimatedContent: verified API and callback semantics

All requested values exist: `distance=100`, `direction="vertical"`, `duration=.8`, `ease="power3.out"`, `blur=0`, `stagger=.08`, `threshold=.1`. Additional real controls include `animateOpacity` (default true), `initialOpacity` (default 0), `trigger`, `once`, `onStart`, `onComplete`, `container`, `delay`, `scale`, `rotate`, `tilt`, `wipe`, scrub and disappearance settings. No invented `enabled`, `inView`, `play` or `onAnimationComplete` prop exists.

It creates a paused GSAP timeline with `fromTo`, then plays on mount or ScrollTrigger entry. With a positive stagger it targets direct children. Its native from-state is y=100, scale=1, opacity=0; completion clears filter/transform on its targets. The callback precedes settle. At rest it must never clear transforms belonging to a carousel, image stack, lanyard, hover card, or dialog shell.

Unmodified nesting is not a true visible two-stage composition: Animated's initialized zero opacity hides Fade; delaying its mount until Fade completion can instead introduce a 100px position snap and another fade-out. The plan adds a preparation/start handle around this **same** timeline and uses the real `animateOpacity=false` option for phase continuity. Its requested distance/ease/duration/stagger remain intact. Reduced motion and cleanup limitations match Fade: mount-time preference, inline hidden SSR wrapper, context revert on disposal, no cross-document ledger.

## Install and adaptation boundary

The implementation should vendor the six exact extracted source files under `src/components/react-bits/v8/`, preserving these original payloads as immutable audit baselines. This repository has no shadcn scaffold; running `npx shadcn@latest add` risks unrelated configuration/vendor changes and fetch drift. Scoped vendoring is explicitly allowed by the brief. Install the one union dependency normally with `npm install 'gsap@^3.13.0'`, preserving existing dependencies and the lockfile. Record the version actually resolved; no version has been installed or measured here.

Maintain an explicit diff against the six original files for external target bindings, prepared timeline control, live preference/pause/event boundaries, lost-context and complete resource cleanup. Keep shaders, random/particle behavior, noise masks, physics, timings and requested props. Do not copy just the mathematical idea into a new controller or present a CSS/WAAPI lookalike as either requested component.

There is **no missing requested prop/API incompatibility**. There is a genuine stock-only composition limitation: strict visible Fade-then-Animated, permanent SSR fallback and application lifecycle behavior cannot all be obtained by pasting the four original components unchanged. The brief allows minimal lifecycle/sequencing/theme adaptations; the implementation must prove those adaptations on a representative real SSR unit before broad rollout. No browser proof or hardware-performance claim is made in this planning audit.
