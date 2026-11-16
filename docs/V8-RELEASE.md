# V8 release — 2026-11-17

Status: release preparation; commit, push and deployment verification pending.

The user authorized committing and pushing the accepted V8 candidate to the existing private repository and completing the existing deployment plan where supported. Repository visibility, account plan and settings remain unchanged.

The accepted source identity is `deb24a3c33613bd40552a3d6e77c1d788bd32b472a0b5782a88008c6de8f6616`, frozen in `.checkpoints/v8-2026-11-13/implementation/final-candidate-2026-11-16T18-53-17Z`. The baseline is `db960ee964392bf909420d1f8e334b9159604fe7`. [V8-SOURCE-INDEX.json](V8-SOURCE-INDEX.json) records all 27 source files, two intended deletions and 75 accepted build files. Release evidence resides under `.checkpoints/v8-2026-11-13/release-2026-11-17/`; `staging-allowlist.txt` is the exact staging scope. Historical and unrelated files remain on disk.

Local acceptance includes 58 passing tests, content validation, Astro check with zero errors/warnings and three existing hints, seven built routes, protected assets and upstream provenance. The original broad browser report passed 19 of 21 cases; two focused passing reruns resolve the remaining distinct cases on unchanged source. Additional Glare 1/1 and lifecycle 5/5 checks passed. [Implementation](V8-IMPLEMENTATION.md), [QA](V8-QA.md), [independent design review](V8-ALL-BODY-FINAL-DESIGN-REVIEW.md) and [source audit](V8-SOURCE-AUDIT.md) preserve their original local-handover chronology; this release record governs subsequent publication status.

The existing release branch is `main`, remote is `https://github.com/Yunachz/yunachz.github.io.git`, workflow is `.github/workflows/deploy.yml`, and configured Pages URL is `https://yunachz.github.io/`. A workflow artifact and the actual public response must be verified before claiming a V8 public release.

Local browser evidence used ANGLE SwiftShader and does not establish hardware GPU performance. Some cold entries settled through the bounded watchdog; later section samples include real Fade callbacks. Measured CLS was 0–0.00421. Clipboard backend was simulated with trusted button input, so real clipboard operation is unverified. The existing large Lanyard bundle advisory remains.
