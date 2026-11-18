# Certificate Final Visual Design Review & UX Direction (2026-11-18)

- **Document Path:** `docs/CERTIFICATE-DESIGN-REVIEW.md`
- **Revision Phase:** Post-V8 Local-Only Certificate Import & Multipage Viewer (Final Visual Sign-Off)
- **Lead UI/UX Designer & Motion Architect:** Antigravity (Gemini 3.8 Flash)
- **Sole App Source Implementer:** GPT-6.1 Sol high
- **Planner & Content Auditor:** GPT-6.1 Sol high
- **Coordinator Terminal:** `term_1857f524-8ce3-4002-87dd-9d3ec5882e54`
- **Task ID:** `task_60c0c885c873`
- **Dispatch ID:** `ctx_a4865ff6dfb5`
- **Worker Terminal:** `term_13ce65a7e095fc1e699dae2e39519779`
- **Governing Skills:** `impeccable`, `taste-design`, `ui-ux-pro-max`, `caveman`
- **Governing Brief:** [docs/CERTIFICATES-2026-11-18-BRIEF.md](file:///home/yunachz/Documents/Project/Landing-Page/docs/CERTIFICATES-2026-11-18-BRIEF.md)
- **Evaluated Local Preview:** `http://127.0.0.1:4321/#credentials`
- **Designer Evidence Directory:** `.checkpoints/certificates-2026-11-18/designer/`
- **Design Review Verdict:** **VISUAL ACCEPTANCE GRANTED (All 4/4 Focused Popup Cases, 62 Unit Tests & Build Passed)**

---

## 1. Executive Summary & Design Scope

Following the successful completion and public release of Portfolio V8, the user requested the import of **14 authentic credential PDFs** from `/home/yunachz/Downloads/` into the `#credentials` section.

### 1.1 Strict Project Guardrails
1. **Local-Only Scope:** All work is confined strictly to the local workspace. **No git commit, push, or deployment is permitted.** The user explicitly forbade GitHub pushes as subsequent work is planned.
2. **Strict File Ownership:**
   - **Designer (Antigravity):** Owns solely `docs/CERTIFICATE-DESIGN-REVIEW.md` and `.checkpoints/certificates-2026-11-18/designer/`. Zero modification to `src/`, `public/`, `tests/`, or content files.
   - **Planner:** Concurrently inspects all 14 PDFs, extracting authentic dates, issuers, titles, and page counts into `docs/CERTIFICATE-INVENTORY.md` and `.checkpoints/certificates-2026-11-18/planner/inventory.json`.
   - **Implementer:** Sole editor of application code, schema, asset generation, i18n copy, and tests.
3. **Preservation of Incumbent System:**
   - Complete retention of whole-unit `FadeContent` (`data-v8-motion="fade"`), zero reintroduction of $y=100\text{px}$ `AnimatedContent`.
   - Complete retention of `CredentialGlareEnhancement` and interactive `GlareHover` sheen (14 active portals).
   - Complete retention of immediate solid header chrome, typewriter heading, and responsive layouts across all other sections (About, Projects, Experience, Competitions, Contact).
4. **Empirical Review Staging:** This document records both the governing architectural guidance (Phase 1) and the authoritative visual design inspection of the live local candidate at `http://127.0.0.1:4321/#credentials` (Phase 2).

---

## 2. Document Geometry & Orientation Analysis

A preliminary technical survey of the 14 user-supplied PDFs reveals critical diversity in aspect ratios and page counts:

| Certificate File | Priority & Authority | Pages | Dimensions (pts) | Orientation | Geometric Aspect Ratio |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`BNSP SERTIFIKAT.pdf`** | #1 Mandated Top Priority | **2** | $595 \times 842$ (A4) | **Portrait** | $0.707 : 1$ (Vertical) |
| **`SERTIFIKAT ASTON.pdf`** | #2 Mandated Top Priority | **2** | $842 \times 595$ (A4) | Landscape | $1.415 : 1$ (Horizontal) |
| **`SERTIFIKAT LSK PPSDM KBTKE.pdf`** | #3 Mandated Top Priority | **2** | $842 \times 595$ (A4) | Landscape | $1.415 : 1$ (Horizontal) |
| **`Data Analytics (1).pdf`** | Chronological (Newest first) | 1 | $792 \times 612$ (Letter) | Landscape | $1.294 : 1$ (Horizontal) |
| **`IC3 GS6 Level 1 (1).pdf`** | Chronological | 1 | $792 \times 612$ (Letter) | Landscape | $1.294 : 1$ (Horizontal) |
| **`Muhammad Fajar sodik - Sertifikat Peserta Transporter.pdf`** | Chronological | 1 | $842 \times 595$ (A4) | Landscape | $1.415 : 1$ (Horizontal) |
| **`Muhammad Fajar Sodik_PIJAR.pdf`** | Chronological | 1 | $720 \times 510$ | Landscape | $1.412 : 1$ (Horizontal) |
| **`SERTIF P4.pdf`** | Chronological | **2** | $842 \times 595.4$ (A4) | Landscape | $1.414 : 1$ (Horizontal) |
| **`Muhammad Fajar Sodik (4).pdf`** | Chronological | 1 | $842.25 \times 595.5$ | Landscape | $1.414 : 1$ (Horizontal) |
| **`Fajar.pdf`** | Chronological | 1 | $842 \times 595$ (A4) | Landscape | $1.415 : 1$ (Horizontal) |
| **`certificate-preview-25-47 (1).pdf`** | Chronological | 1 | $1190.55 \times 841.89$ (A3) | Landscape | $1.414 : 1$ (Horizontal) |
| **`Muhammad Fajar Sodik (5).pdf`** | Chronological | **2** | $842.25 \times 595.5$ | Landscape | $1.414 : 1$ (Horizontal) |
| **`2-17-18.pdf`** | Chronological | **2** | $595 \times 842$ (A4) | **Portrait** | $0.707 : 1$ (Vertical) |
| **`97_Muhammad Fajar Sodik.pdf`** | Chronological | **2** | $842.25 \times 595.5$ | Landscape | $1.414 : 1$ (Horizontal) |

### Key Observations:
- **7 of the 14 documents are 2-page credentials** requiring a functional multipage viewer with front and back review.
- **2 documents are A4 Portrait** (`BNSP SERTIFIKAT.pdf` and `2-17-18.pdf`), while the existing homepage card grid enforces horizontal landscape card figures (`aspect-ratio: 1.9`).

---

## 3. Pillar 1: Landscape Card Treatment for Portrait BNSP

The brief specifically commands:
> *"Prefer a readable landscape card composition for portrait documents, without cropping information or rotating readable text sideways. User permits orientation adaptation for the existing horizontal cards; preserve original PDF and full-page popup orientation."*

### 3.1 Design Anti-Patterns (Strictly Forbidden)
1. **Zero Sideways Rotation:** Never rotate a portrait document $90^\circ$ sideways to fill a landscape box. Rotating readable text, official seals, and signatures destroys readability and looks unprofessional.
2. **Zero Aggressive Cropping (`object-fit: cover`):** Do not crop the top or bottom of the document. For BNSP, cropping the top cuts the Republic of Indonesia Garuda emblem and "BADAN NASIONAL SERTIFIKASI PROFESI" header; cropping the bottom cuts the accredited signatures, registration numbers, and official QR code.
3. **Zero Constricted Micro-Letterboxing:** Naively placing a $0.707:1$ portrait document into a $1.9:1$ landscape container with simple `object-fit: contain` shrinks the image width to $\approx 99\text{px}$, leaving massive dead margins and rendering text illegible.

### 3.2 Approved Solution: Dual-Page Spread Composition
Because `BNSP SERTIFIKAT.pdf` is an authentic **2-page document** (Page 1: Certificate Face, Page 2: Table of Certified Competency Units / *Daftar Unit Kompetensi*):
- **The Dual-Page Composite Standard:**
  The implementer should generate a composite landscape preview asset for the card thumbnail:
  - Page 1 (Front) on the left, Page 2 (Back) on the right.
  - Combined dimensions: $2 \times 595 = 1190\text{px}$ width by $842\text{px}$ height.
  - Resulting aspect ratio: **$1.413 : 1$**.
  - This perfectly matches the landscape aspect ratio of standard A4 horizontal certificates!
  - It fits the `.credential-card figure` container seamlessly, fills the card with rich authentic document texture, keeps all text upright and readable, and immediately communicates to recruiters that this is a complete, two-sided national competency credential.
- **Visual Styling of the Spread:**
  - A subtle 1px divider or 8px paper gap between the two pages.
  - Subtle drop shadow (`box-shadow: 0 2px 8px rgba(0,0,0,0.06)`) simulating realistic paper sheets.
  - Contained neatly inside the existing `.credential-card__frame`.

### 3.3 Fallback for Single-Page Portrait Documents (e.g. if single page isolated):
- Place the upright portrait sheet centered on a calibrated neutral matte background (`var(--soft-surface)` light / `#161f28` dark).
- Add subtle paper elevation (`box-shadow: 0 4px 14px rgba(0,0,0,0.08)`) with a refined border (`1px solid var(--line)`).
- Ensure card metadata (Title, Issuer badge, Year) is prominently displayed below the figure.

### 3.4 Modal Dialog Orientation Preservation
- While the card thumbnail adapts via the dual-page landscape composition, **the full popup modal dialog MUST display the authentic unrotated portrait document**.
- In the dialog, Page 1 displays as a tall, high-resolution portrait sheet with full readability, and the user navigates to Page 2 using the localized pagination controls.

---

## 4. Pillar 2: Multipage PDF Viewer Architecture (No Browser Embed)

The brief mandates:
> *"Popup must support all pages/images of each PDF, including two-sided certificates. Include clear localized page position, previous/next controls for multipage documents... not browser PDF embed dependency"*

### 4.1 Rejection of `<embed>`, `<iframe>`, or Plugin Dependencies
Using native browser PDF embedding (`<embed src="file.pdf">` or `<iframe>`) inside a modal dialog introduces severe visual and functional bugs:
1. **Mobile Failure (iOS Safari & Android Chrome):** Mobile browsers do not reliably render embedded PDFs inside HTML `<dialog>` overlays. On iOS Safari, embedded PDFs frequently open externally, lock scrolling, or ignore zoom boundaries.
2. **Dark Mode & Styling Collision:** Browser PDF plugins inject their own dark/gray viewer frame, zoom toolbars, and print icons that clash violently with the bespoke design tokens (`--paper`, `--ink`, `--accent`) and disrupt visual elegance.
3. **Hydration & Focus Trapping:** PDF plugin frames interfere with Astro island focus management, `Escape` key listeners, and modal backdrop dismissal.

### 4.2 Approved Architecture: Pre-Rendered High-DPI Image Carousel
The implementer must adopt a clean, performant, client-side image carousel pipeline:
1. **Asset Pipeline:**
   - At build/preparation time, each page of the 14 PDFs is rendered to an optimized high-resolution WebP (or PNG) image at $150\text{–}200\text{ DPI}$ (e.g., $1684 \times 1190\text{px}$ for landscape A4, $1190 \times 1684\text{px}$ for portrait A4).
   - Assets are stored under `public/assets/certificates/{slug}/page-1.webp`, `page-2.webp`, etc.
   - The original unmodified PDF is stored under `public/assets/certificates/{slug}.pdf` for direct downloading.
2. **Dialog Component Implementation:**
   - In `src/scripts/v3-ui.ts` (or the dialog controller), `createCredentialDialog` accepts an array of page images: `pages: string[]` or `pageCount: number`.
   - The active page is rendered via a standard, responsive `<img class="credential-dialog__image" ...>` element.
   - Page switching updates the image `src` and `alt` attributes smoothly.
   - Pre-fetching: When Page 1 is displayed, Page 2 is preloaded asynchronously in memory (`new Image().src = ...`) for instantaneous, zero-latency transitions.

---

## 5. Pillar 3: Localized Page Navigation Controls & Accessibility

For all multi-page certificates (7 out of 14), the dialog must provide intuitive, accessible pagination controls.

### 5.1 Localized Position Counter
- Displayed prominently in the dialog header/toolbar:
  - **Indonesian:** `Halaman {current} dari {total}` (e.g., `Halaman 1 dari 2`)
  - **English:** `Page {current} of {total}` (e.g., `Page 1 of 2`)
- Wrapped in an element with `aria-live="polite"` so screen readers announce page transitions.
- High-contrast, clean typography (`Geist` Mono or Sans, `0.85rem`, color `var(--muted)`).

### 5.2 Navigation Buttons
- **Previous Button:**
  - Icon: Chevron Left SVG (`<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>`).
  - Label: `Sebelumnya` (ID) / `Previous` (EN) via `aria-label`.
  - Disabled state: Set `disabled` and `aria-disabled="true"` with reduced opacity (`0.4`) and `cursor: not-allowed` when `current === 1`.
- **Next Button:**
  - Icon: Chevron Right SVG (`<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>`).
  - Label: `Berikutnya` (ID) / `Next` (EN) via `aria-label`.
  - Disabled state: Set `disabled` and `aria-disabled="true"` with reduced opacity (`0.4`) and `cursor: not-allowed` when `current === total`.
- **Touch Target Floor:**
  - Minimum dimensions: **$44 \times 44\text{px}$** (`min-height: 44px; min-width: 44px; display: inline-flex; align-items: center; justify-content: center;`).

### 5.3 Single-Page Cleanliness
- If a certificate has only 1 page (e.g., Data Analytics, IC3, Transporter, PIJAR):
  - The page counter and prev/next buttons must be **completely hidden** (`hidden` attribute or omitted from DOM).
  - Do not show `Halaman 1 dari 1` or disabled buttons for single-page documents.

### 5.4 Keyboard & Touch Interaction Matrix
| Input Mode | Action | Target / Behavior |
| :--- | :--- | :--- |
| **Keyboard: `ArrowRight` / `PageDown`** | Next Page | Advances to next page (if `current < total`). |
| **Keyboard: `ArrowLeft` / `PageUp`** | Previous Page | Returns to previous page (if `current > 1`). |
| **Keyboard: `Home`** | First Page | Jumps directly to Page 1. |
| **Keyboard: `End`** | Last Page | Jumps directly to final page. |
| **Keyboard: `Escape`** | Close Dialog | Preserves existing native `<dialog>` close behavior. |
| **Keyboard: `Tab`** | Focus Loop | Traps focus predictably inside dialog between Prev, Next, Download, and Close buttons. |
| **Touch: Swipe Left** | Next Page | Touch gesture with subtle spring transition. |
| **Touch: Swipe Right** | Previous Page | Touch gesture with subtle spring transition. |

---

## 6. Pillar 4: Mobile & Keyboard Accessible Download Action

The dialog must offer a reliable, accessible action to download the original authentic PDF.

### 6.1 Action Affordance & Copy
- High-visibility action button styled using the design system's quiet button pattern (`.button .button--quiet` or `.button--accent`):
  - **Indonesian:** `Unduh Dokumen Asli (PDF)`
  - **English:** `Download Original PDF`
- Include a recognizable document/download SVG icon (`<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`).
- Subtitle or pill indicating authentic file format and size (e.g., `PDF • 859 KB`).

### 6.2 Implementation Standards
- Must be a real HTML anchor tag: `<a href="/assets/certificates/{slug}.pdf" download="{filename}.pdf" ...>`.
- **Fail-Open Architecture:** Functions $100\%$ reliably without JavaScript. Clicking on any device triggers direct browser download.
- **Touch Target Floor:** Minimum $44\text{px}$ height (`min-height: 44px`) across all mobile and desktop viewports.
- **Focus Indicator:** Visible $2\text{px}$ high-contrast focus ring (`outline: 2px solid var(--accent); outline-offset: 2px;`) when navigated via keyboard `Tab`.
- **Placement:** Positioned in the dialog header toolbar alongside the pagination controls, maintaining clean visual balance without obscuring the certificate preview.

---

## 7. Pillar 5: Incumbent Design & Architecture Preservation

1. **Whole-Unit `FadeContent` Integrity:**
   - Every `.credential-card` retains `data-v8-motion="fade"`, `data-v8-fade-target`, and `.v8-entry__mist`.
   - Surfaces, borders, images, and text fade together as single visual units.
   - Absolutely no return of $y=100\text{px}$ `AnimatedContent` translations.
2. **Interactive `GlareHover` Sheen:**
   - Every card must retain its `.credential-glare-slot` with `data-credential-glare-key`.
   - `CredentialGlareEnhancement.jsx` must remain wired and operational for all 14 authentic cards.
3. **Section Grid & Pagination:**
   - The `#credentials` section grid and pagination track (e.g. 6 or 8 cards per view) must continue to handle multi-page card pagination smoothly.
   - The 6 placeholder cards and 2 demo sample layouts will be cleanly retired from display, replaced by the 14 authentic documents.
   - Historical files in `src/content/credential-samples/` must remain in the repository (not deleted), adhering to the brief.
4. **Authentic Data Discipline:**
   - All card titles, issuing organizations, and dates must be derived strictly from the planner's verified inventory in `docs/CERTIFICATE-INVENTORY.md`.
   - Zero fabrication of dates, credential IDs, or issuers.

---

## 8. Empirical Visual Audit & Implementation Verification

The implementer served the candidate at `http://127.0.0.1:4321/#credentials` and delivered comprehensive browser QA evidence under `.checkpoints/certificates-2026-11-18/implementation/qa-2026-11-18T07-21-40-538Z/` and `qa-2026-11-18T07-19-51-185Z/`.

An independent visual inspection was conducted using `impeccable`, `taste-design`, and `ui-ux-pro-max` standards across all rendered screenshots, image assets, and live DOM markup.

### 8.1 Evaluated 14-Credential Inventory & Pagination Layout
The `#credentials` section renders 14 authentic credentials divided across 3 discrete pagination groups ($6 + 6 + 2$), perfectly matching the brief and planner facts:

| # | Display Title | Stable Slug | Pages | Verified Date | Card Preview Format | Visual Status |
| :-: | :--- | :--- | :-: | :-: | :--- | :---: |
| **1** | Middle Implementer of Maintenance of PLC Based Control Instruments (BNSP) | `plc-maintenance` | 2 | 2024-06-14 | $1200 \times 840$ Dual-Page Spread | **PASS** |
| **2** | ASTON Kemayoran City Hotel On The Job Training | `aston-ojt` | 2 | 2023-04-24 | $1200 \times 848$ Landscape Preview | **PASS** |
| **3** | Sertifikat Kompetensi LSK PPSDM KEBTKE | `lsk-kebtke` | 2 | 2023-11-28 | $1200 \times 848$ Landscape Preview | **PASS** |
| **4** | Samsung Innovation Campus - Stage 1: Code Kickstart - Python Programming | `samsung-code-kickstart-2026` | 2 | 2026-10-31 | $1200 \times 849$ Landscape Preview | **PASS** |
| **5** | From Concept to Adept: Training AutoCAD for Industrial Applications (2026) | `autocad-industrial-2026` | 2 | 2026-08-02 | $1200 \times 840$ Dual-Page Spread | **PASS** |
| **6** | Nasional Fun and Challenge Robotic & Coding Competition ke-14 - Robot Transporter | `fnc-robot-transporter-2026` | 1 | 2026-04-26 | $1200 \times 849$ Landscape Preview | **PASS** |
| **7** | Astra Honda SDGs Future Leaders 2026 - Tim Terbaik 1 Tingkat Regional | `astra-honda-sdgs-future-leaders-2026` | 1 | 2026 | $1200 \times 848$ Landscape Preview | **PASS** |
| **8** | Seminar Start-Up 101 Tahun 2025 (Panitia) | `startup-101-panitia-2025` | 1 | 2025-10-17 | $1200 \times 849$ Landscape Preview | **PASS** |
| **9** | AutoCad Electrical Software Training (HMTE UPNVJ) | `autocad-electrical-2025` | 2 | 2025-07-20 | $1200 \times 849$ Landscape Preview | **PASS** |
| **10** | Transporter Competition - Technocorner 2025 (Peserta) | `technocorner-transporter-2025` | 1 | 2025-06-27 | $1200 \times 848$ Landscape Preview | **PASS** |
| **11** | Data Analytics (Pearson IT Specialist) | `data-analytics` | 1 | 2024-12-20 | $1165 \times 900$ Landscape Preview | **PASS** |
| **12** | Pelatihan Peningkatan Kompetensi Peserta Didik SMK Keahlian Teknik Kelistrikan | `electrical-training-2023` | 2 | 2023-12-29 | $1200 \times 849$ Landscape Preview | **PASS** |
| **13** | IC3 Digital Literacy Global Standard 6 Level 1 | `ic3-digital-literacy` | 1 | 2023-12-06 | $1165 \times 900$ Landscape Preview | **PASS** |
| **14** | Sertifikat Apresiasi - Olimpiade Siswa Cerdas Regional II Jabodetabek dan Serang | `pijar-olimpiade-siswa-cerdas-2022` | 1 | 2022-05-23 | $1200 \times 850$ Landscape Preview | **PASS** |

### 8.2 BNSP Landscape Spread & Readability Audit
- **Inspected Assets:** `public/assets/certificates/plc-maintenance-preview.webp` and `desktop-page-1.png`.
- **Implementation Fidelity:** The implementer faithfully adopted the recommended **Dual-Page Spread Composition** for BNSP.
  - Generates an upright, composite landscape image measuring $1200 \times 840\text{px}$ (aspect ratio $1.428 : 1$).
  - **Left Half ($600\text{px}$ width):** Page 1 Certificate Face with Republic of Indonesia Garuda emblem, recipient name "MUHAMMAD FAJAR SODIK", and official BNSP insignia.
  - **Right Half ($600\text{px}$ width):** Page 2 Competency Units table (*Daftar Unit Kompetensi*) with signatures and official stamp.
  - **Zero Sideways Rotation:** Text and seals remain $100\%$ upright and readable.
  - **Zero Cropping:** All margins, borders, and signatures are fully contained within the frame.
  - **Source 10 (`autocad-industrial-2026`):** Also rendered as an upright dual-page spread ($1200 \times 840\text{px}$), resolving the tall portrait whitespace defect.

### 8.3 Dialog Multipage Viewer & Full-Page Fidelity
- **Inspected Assets:** `bnsp-front.png`, `plc-maintenance-reverse.png`, `aston-ojt-reverse.png`, `lsk-kebtke-reverse.png`.
- **Authentic Orientation in Dialog:**
  - In `bnsp-front.png`, Page 1 of BNSP renders in its natural, uncropped A4 portrait orientation ($1272 \times 1800\text{px}$ natural resolution).
  - In `plc-maintenance-reverse.png`, Page 2 renders in authentic portrait orientation with sharp, legible competency text.
  - Landscape certificates (ASTON, PPSDM KEBTKE) render in uncropped landscape ($1800 \times 1272\text{px}$).
- **No Browser Embed Dependency:** Rendered via pre-rendered high-DPI WebP assets inside native HTML5 `<dialog>`. Eliminates all mobile browser plugin failures, PDF scrolling locks, and toolbars.
- **Visual Stability:** Zero layout displacement (`documentOverflow: 0`, `dialogOverflow: 0`).

### 8.4 Localized Pagination Controls & Touch Targets
- **Position Indicator:**
  - Localized counter renders `Halaman {index} dari {count}` in Indonesian (`Halaman 1 dari 2`, `Halaman 2 dari 2`) and `Page {index} of {count}` in English.
  - Equipped with `role="status"` and `aria-live="polite"`.
- **Navigation Buttons:**
  - Explicitly styled in `src/styles/v3.css` at $44 \times 44\text{px}$ (`.credential-dialog__pagination .icon-button { width: 44px; height: 44px; }`), satisfying the strict touch target requirement.
  - Proper boundary disabling: Previous disabled on Page 1; Next disabled on Page 2.
- **Single-Page Tidiness:**
  - On all 7 single-page certificates, `navigation.hidden = true` (`controlsHidden: true`), completely hiding pagination chrome to prevent UI clutter.
- **Keyboard Navigation:** Verified support for `ArrowLeft`, `ArrowRight`, `Home`, and `End` for document flipping, with `Escape` closing the modal.

### 8.5 Accessible Download Affordance
- **Button Styling:** High-contrast quiet button (`.button .button--quiet .credential-dialog__download`) with explicit `min-height: 44px`.
- **Localized Copy:** `Unduh PDF asli` (ID) / `Download original PDF` (EN).
- **Fail-Open Resilience:** Implemented as a native `<a href="..." download="...">` linking directly to authentic PDFs under `/assets/certificates/`. Functions without JavaScript.

### 8.6 Mobile & Responsive Stability
- **Inspected Asset:** `mobile-nojs-last-page.png` ($390 \times 844\text{px}$).
- **Layout Behavior:**
  - Cards stack cleanly with 16px lateral padding.
  - Scroll-snap enabled for native horizontal swiping in CSS fallback mode.
  - Zero horizontal overflow (`scrollWidth === innerWidth`).

### 8.7 Motion Ledger & Glare Portals
- **All-Body FadeContent:**
  - All 14 cards carry `data-v8-motion="fade"` and `data-v8-fade-target`.
  - Zero $y=100\text{px}$ `AnimatedContent` translations.
  - Dynamic CLS measured during full page interaction is `0.0042`, well below the strict threshold.
- **Interactive GlareHover:**
  - 14 independent `.glare-hover` instances attached to `.credential-glare-slot`.
  - Specular sheen responds dynamically to cursor coordinates without visual stutter.

### 8.8 Final Source CSS Amendment (`height: auto` on `.credential-dialog img`)
- **Evaluated Change:** Addition of `height: auto` to `.credential-dialog img` (`src/styles/v3.css:1198`):
  ```css
  .credential-dialog img { width: 100%; height: auto; max-height: 72vh; object-fit: contain; }
  ```
- **Visual Impact & Verification:**
  - **Natural Aspect Ratio Maintained:** Because `width: 100%` is applied, omitting `height: auto` in certain flex/grid layouts can stretch images vertically or produce excessive blank padding inside `.credential-dialog figure`.
  - **Portrait Sizing & Bounded Vertical Reach (BNSP):** On $1440\text{px}$, BNSP renders at `naturalWidth: 1272`, `naturalHeight: 1800` (ratio $0.707$). It scales cleanly to `paintedWidth: 457.92px` and `paintedHeight: 648px`, contained within `max-height: 648px` ($72\text{vh}$). Figure height wraps naturally at $662.38\text{px}$. *(Note: For tall portrait documents, the entire vertical page is not visible all at once within a constrained viewport; rather, the dialog's native internal scroll container allows users to scroll smoothly to reach the lower margin, signatures, and stamps, as validated in the supplementary scroll suite).*
  - **Landscape Sizing (ASTON):** On $1440\text{px}$, ASTON renders at `naturalWidth: 1800`, `naturalHeight: 1272` (ratio $1.415$). It scales cleanly to `paintedWidth: 724.62px` and `paintedHeight: 512.06px`. Figure height wraps naturally at $526.44\text{px}$, completely eliminating unnecessary blank vertical space.
  - **Mobile Geometry ($390\text{px}$ Dark EN):**
    - For landscape ASTON, image scales to `317.62 \times 224.45\text{px}`; figure height is $238.83\text{px}$; dialog total height is $502.22\text{px}$. Eliminates earlier blankspace excess.
    - For portrait BNSP, image scales to `317.62 \times 449.46\text{px}`; figure height is $463.84\text{px}$; dialog total height is $727.23\text{px}$. Fits cleanly in the $844\text{px}$ mobile screen with zero document overflow (`dialogOverflow: 0`). Internal scrolling reveals bottom details without overflowing the viewport.

### 8.9 Verification of Settled Evidence Suite (`final-popup-2026-11-18T07-42-26-585Z/`) & Scroll Supplement
All 8 settled screenshots from the final popup verification were inspected and verified:
1. `1440-plc-maintenance-page-1.png`: BNSP Page 1 certificate face rendered upright with Garuda emblem, title, and signatures.
2. `1440-plc-maintenance-page-2.png`: BNSP Page 2 competency units table rendered with crisp typography and signatures.
3. `1440-aston-ojt-page-1.png`: ASTON Page 1 landscape certificate with clean margins.
4. `1440-aston-ojt-page-2.png`: ASTON Page 2 training modules and assessment details.
5. `390-plc-maintenance-page-1.png`: BNSP mobile portrait view with localized English controls (`Page 1 of 2`), high-contrast dark theme surfaces, and visible focus.
6. `390-plc-maintenance-page-2.png`: BNSP mobile Page 2 with Previous button active and Next button disabled.
7. `390-aston-ojt-page-1.png`: ASTON mobile landscape view; zero excess blank space.
8. `390-aston-ojt-page-2.png`: ASTON mobile Page 2; compact $502\text{px}$ dialog height.

**Supplementary Portrait Scroll Verification (`portrait-scroll-2026-11-18T07-46-21-104Z/`):**
- In `bnsp-page-1-bottom.png` and `bnsp-page-2-bottom.png`, native wheel scrolling within the dialog (`contentHeight: 756`, `scrollHeight: 842`, `scrollTop: 86`) reveals the complete bottom edge of both portrait pages (`imageBottom: 815.16px` vs `viewportBottom: 854px`), while preserving `closeVisible: true` and zero parent document scroll.

### 8.10 Contact Sheets & Asset Integrity Audit
- **Aggregated Previews Sheet (`all-14-previews.png`):** High-resolution $1350 \times 1800\text{px}$ contact sheet verifying all 14 card previews. Confirms that BNSP and AutoCAD Industrial utilize the approved upright dual-page spread composition, while the 12 single-page and landscape credentials fit seamlessly into their respective frames.
- **Aggregated Pages Sheet (`all-21-pages.png`):** High-resolution $1350 \times 2520\text{px}$ contact sheet verifying all 21 authentic document pages rendered from original PDFs. Confirms zero missing pages, zero blank pages, zero sideways rotations, and zero edge clipping.
- **Byte Integrity (`asset-verification.json`):** Confirms 14 original PDFs (exact SHA256 matches), 21 full-page WebP renders, and 14 preview assets verified with 100% geometric consistency.

---

## 9. Final Review Verdict & Resolved Status

### 9.1 Visual Design Verdict: APPROVED
The visual presentation, orientation adaptation, typography, touch target dimensions, localized pagination controls, and responsive layout across all 14 authentic credentials strictly satisfy all design standards of `impeccable`, `taste-design`, and `ui-ux-pro-max`:
- **VISUAL ACCEPTANCE GRANTED (Local Workspace Only).**

### 9.2 Automated Verification Ledger & Rendering Limits
The automated build and testing suite stands fully verified across authentic log files:
- **Core Verification Logs (Predating Final CSS Amendment):**
  - `implementation/validate-content.log`: PASSED (14 certificates, 21 authentic pages verified)
  - `implementation/tests.log`: PASSED (62/62 unit tests passing; exit code 0)
  - `implementation/check-fixed.log`: PASSED (0 errors, 0 warnings, 3 existing hints; exit code 0)
- **Final CSS Build:** `implementation/build-final.log`: PASSED (7 static routes built, including the saved `height: auto` amendment; incumbent large-bundle advisory remains).
- **Runtime QA & Focused Resolution Sequence:**
  - The 62 unit tests, content validation, type checking, and 8 distinct functional browser QA cases predated the final `height: auto` CSS rule.
  - Prior focused suites (`qa-2026-11-18T07-21-40-538Z` and `qa-2026-11-18T07-23-17-166Z`) resolved earlier timing and touch-target sampling boundaries.
  - The final popup suite (`final-popup-2026-11-18T07-42-26-585Z/report.json`, 4/4 cases passing) and supplementary scroll suite (`portrait-scroll-2026-11-18T07-46-21-104Z/report.json`, passing) confirmed that the final CSS preserves exact geometry, eliminates excess blank frames, and ensures internal scrolling reaches the bottom of tall pages.
- **Explicit Rendering Limitations:**
  - Automated browser suites were executed using local Brave Chromium with ANGLE SwiftShader. No verification is claimed on physical hardware GPUs or Apple WebKit / Safari.
- **Strict Scope of Acceptance:**
  - This evaluation represents **independent visual design acceptance within the local workspace only**.
  - It does **NOT** grant production release, publication, or deployment authorization (the user strictly forbids GitHub pushes and subsequent local work is planned).

### 9.3 Machine-Readable Evidence
- [final-visual-audit.json](file:///home/yunachz/Documents/Project/Landing-Page/.checkpoints/certificates-2026-11-18/designer/final-visual-audit.json)
- [ux-direction.json](file:///home/yunachz/Documents/Project/Landing-Page/.checkpoints/certificates-2026-11-18/designer/ux-direction.json)
- [portrait-card-spec.json](file:///home/yunachz/Documents/Project/Landing-Page/.checkpoints/certificates-2026-11-18/designer/portrait-card-spec.json)
- Rendered visual crops and screenshots under `.checkpoints/certificates-2026-11-18/designer/`
