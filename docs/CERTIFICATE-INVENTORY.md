# Certificate source inventory - 2026-11-18

Complete: all 14 provided originals exist, open, and render. All 21 pages were opened as full PNGs and visually read. No missing/corrupt PDF, failed extraction command, failed render, blank page, SHA256 duplicate, or visually duplicated credential was found. Seven PDFs have two meaningful pages; none of their reverse pages may be dropped. Original SHA256 values were rechecked after inspection and are unchanged.

Machine-readable source of truth: `.checkpoints/certificates-2026-11-18/planner/inventory.json`. Evidence lives under the same planner directory, numbered by the source-list index in the brief. `extraction.json`, `pdfinfo.txt`, per-page info, extracted text and full PNG renders are retained. Six existing credentials match originals; eight are new. No application, schema, public asset, build, test, commit, push or deployment work was performed by this planner.

## Ordering and date rules

First three are fixed by user instruction: BNSP, ASTON, PPSDM KEBTKE. The rest use actual certificate year, newest first. For dates within a known year, use an explicit issue/award date when present, otherwise an explicit event-end date only for sorting. Do not label event end as issue date. Astra Honda prints 2026 only: place it after dated 2026 items as a deterministic editorial tie-break; its true position within 2026 remains unknown. Never substitute January 1, PDF creation time, filename, birth date, a cited regulation year or batch ending year.

| Display position | Source # | Stable slug | Actual year | Date basis | Pages | Existing record |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 14 | `plc-maintenance` | 2024 | 2024-06-14 | 2 | Match |
| 2 | 13 | `aston-ojt` | 2023 | 2023-04-24 | 2 | Match |
| 3 | 12 | `lsk-kebtke` | 2023 | 2023-11-28 | 2 | Match |
| 4 | 11 | `samsung-code-kickstart-2026` | 2026 | 2026-10-31 | 2 | New |
| 5 | 10 | `autocad-industrial-2026` | 2026 | 2026-07-25 to 2026-08-02 (event; issue unknown) | 2 | New |
| 6 | 8 | `fnc-robot-transporter-2026` | 2026 | 2026-04-26 | 1 | New |
| 7 | 7 | `astra-honda-sdgs-future-leaders-2026` | 2026 | 2026 only; month/day unknown | 1 | New |
| 8 | 6 | `startup-101-panitia-2025` | 2025 | 2025-10-17 to 2025-10-17 (event; issue unknown) | 1 | New |
| 9 | 9 | `autocad-electrical-2025` | 2025 | 2025-07-12 to 2025-07-20 (event; issue unknown) | 2 | New |
| 10 | 3 | `technocorner-transporter-2025` | 2025 | 2025-06-27 to 2025-06-27 (event; issue unknown) | 1 | New |
| 11 | 1 | `data-analytics` | 2024 | 2024-12-20 | 1 | Match |
| 12 | 5 | `electrical-training-2023` | 2023 | 2023-12-29 | 2 | Match |
| 13 | 2 | `ic3-digital-literacy` | 2023 | 2023-12-06 | 1 | Match |
| 14 | 4 | `pijar-olimpiade-siswa-cerdas-2022` | 2022 | 2022-05-23 | 1 | New |

## Material uncertainties

- Source 7, Astra Honda: program year 2026 is explicit, but no day/month or separate award date appears. The visible issuer brands are Wahana Artha / Honda; the exact legal entity is not stated. Use year-only metadata or omit an issue-date field; omit issuer if a legal entity is required.
- Source 14, BNSP: front Indonesian and English lines both state 14 June 2024. Reverse English also says June 14th 2024, but reverse Indonesian visibly reads 1 Juni 2024. Recommend `2024-06-14` from the front; day confidence is medium because the source itself conflicts. Year 2024 is certain. Preserve both pages and this provenance; do not silently claim agreement.
- Sources 3, 6, 9 and 10 state event dates, without a separate issue date. Keep `issuedAt` absent unless the application explicitly distinguishes event dates. The sort key is not a claim of issuance.
- Source 11 batch is 2026/2027, but award date is 31 October 2026. Source 13 training starts in 2022 and ends in 2023; issue date is 24 April 2023.

## Content and schema guidance

Read `docs/CONTENT-GUIDE.md` and `src/content.config.ts` before import. Existing credentials currently use placeholder media, `sourcePage: 3` from earlier provenance, and no issuer/date/document values. Existing `sourcePage: 3` does not refer to these new PDF pages. Match originals to existing slugs rather than creating six duplicate credentials. Preserve current supported names unless replacing them with the explicit source title is useful; the inventory stores both exact source wording and a supported recommended display name. Every title remains available through original page evidence.

The current credentials schema supports `name`, optional `issuer`, `issuedAt`, `verifyUrl`, `document`, one `media`, optional `sourcePage`, `order` and `draft`; it has no multipage structure. Implementer owns any necessary extension. `issuedAt` is currently a string, so a genuine year-only `2026` is possible, but its UI must not invent month/day. Download must point to original unchanged PDF; viewer must include every page. Visible generic Certiport domain does not prove a credential-specific verification URL. Logo/supporter presence alone must not turn every partner into an issuer.

Two portrait PDF sources require care: source 14 BNSP is a portrait certificate; source 10 has portrait PDF pages containing readable landscape artwork with large white margins. Preserve original full-page portrait orientation in popup and original PDF; horizontal card composition may add space while keeping complete content. No sideways readable text or information crop is justified by source evidence.

Source 8 is authentic participant evidence despite `certificate-preview` in its filename. Source 3 and source 8 are distinct Transporter events (2025 Technocorner and 2026 FNC); source 9 and source 10 are distinct AutoCAD courses (2025 and 2026). Role labels are literal: sources 3/8/10 participant, source 6 committee, source 7 Tim Terbaik 1 regional. Do not infer wins from participant certificates.

## Method and extraction limits

Used system Poppler `pdfinfo -box`, per-page `pdfinfo -f/-l -box`, `pdftotext -layout`, and `pdftoppm` full-page PNG rendering (long edge 1800 px). All commands exited 0. Every page was opened with `view_image`, including all reverse pages. PDFs 7, 8, 10, 12, 13 and 14 have empty text extraction; PDFs 3 and 4 have only partial text. Their missing text was transcribed manually from full renders as the alternate extraction method. Tesseract is not available; no package was installed. Empty extracted text is not a blank page. Text layer dates were checked against images; source metadata dates were never used as credential dates.

## Per-source facts and evidence

### 01. Data Analytics (1).pdf

- Original: `/home/yunachz/Downloads/Data Analytics (1).pdf` (270,016 bytes).
- SHA256: `3524f0d8f4c92cd86e6996f37b2ba9ada5edae53d88d5ab620f35d952013bc9f`. Rechecked unchanged.
- Stable slug: `data-analytics`. Existing match: `src/content/credentials/data-analytics.json`.
- Exact relevant title: Data Analytics.
- Recommended display name: Data Analytics (Pearson IT Specialist).
- Issuer: Certiport / Pearson VUE. Evidence: Certiport, A Pearson VUE Business logo; Pearson VUE managing-director signature; Information Technology Specialist branding.
- Issue/award date: December 20, 2024; normalized issue date: `2024-12-20`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2024; recommended `issuedAt`: `2024-12-20`; sort key: `2024-12-20`. Award date.
- Confidence: title high; issuer high; date high; year high. Identifier: `d3wq-uTFX`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Exact main credential title is Data Analytics; parenthetical identifies visibly branded certification program.
- Visible generic verification domain is verify.certiport.com; no unverified credential-specific URL proposed.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 792 x 612 | landscape, 0 degrees | [1800 x 1391 PNG](../.checkpoints/certificates-2026-11-18/planner/01/page-01.png) | Full landscape award certificate; name, certification title, Date Awarded, verification code, signature and partner logos. No blank page. |

### 02. IC3 GS6 Level 1 (1).pdf

- Original: `/home/yunachz/Downloads/IC3 GS6 Level 1 (1).pdf` (413,877 bytes).
- SHA256: `5d04a391625a4436a0db7537a5928dfb30a5a5aa8efe559a4b623acdbf923f5a`. Rechecked unchanged.
- Stable slug: `ic3-digital-literacy`. Existing match: `src/content/credentials/ic3-digital-literacy.json`.
- Exact relevant title: IC3 GS6 LEVEL 1.
- Recommended display name: IC3 Digital Literacy Global Standard 6 Level 1.
- Issuer: Certiport / Pearson VUE. Evidence: IC3 Digital Literacy certification branding, Certiport explanatory footer, Pearson VUE managing-director signature.
- Issue/award date: DECEMBER 6, 2023; normalized issue date: `2023-12-06`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2023; recommended `issuedAt`: `2023-12-06`; sort key: `2023-12-06`. Date issued.
- Confidence: title high; issuer high; date high; year high. Identifier: `wUYYn-2FLb`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Expanded existing title is supported by Global Standard Six seal plus IC3 GS6 Level 1 text.
- Visible generic verification domain verify.certiport.com; do not invent credential-specific URL.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 792 x 612 | landscape, 0 degrees | [1800 x 1391 PNG](../.checkpoints/certificates-2026-11-18/planner/02/page-01.png) | Full landscape IC3 Level 1 certificate; issue date, code, signature, certification-alignment logos. No blank page. |

### 03. Muhammad Fajar sodik - Sertifikat Peserta Transporter.pdf

- Original: `/home/yunachz/Downloads/Muhammad Fajar sodik - Sertifikat Peserta Transporter.pdf` (1,723,962 bytes).
- SHA256: `71f8736041a159e255630c8e97793d5f4bf67651d3948d865849baeb7269a03e`. Rechecked unchanged.
- Stable slug: `technocorner-transporter-2025`. New credential; no existing record match.
- Exact relevant title: TRANSPORTER COMPETITION.
- Recommended display name: Transporter Competition - Technocorner 2025 (Peserta).
- Issuer: Keluarga Mahasiswa Teknik Elektro dan Teknologi Informasi, Fakultas Teknik UGM. Evidence: Organizer explicitly named in body; UGM departmental and KMTETI committee signatures.
- Issue/award date: Not separately printed; normalized issue date: `None`.
- Event dates: 27 Juni 2025; normalized range: `2025-06-27` to `2025-06-27`.
- Year: 2025; recommended `issuedAt`: `None`; sort key: `2025-06-27`. Explicit event date, not an issue date.
- Confidence: title high; issuer high; date high; year high. Identifier: `None`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Participant certificate only; no win, finalist status or rank stated.
- Only recipient is in PDF text layer; date, title and issuer transcribed from rendered page.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/03/page-01.png) | Landscape participant certificate; Transporter Competition, Technocorner 2025, 27 Juni 2025; three organizing signatures. No reverse. |

### 04. Muhammad Fajar Sodik_PIJAR.pdf

- Original: `/home/yunachz/Downloads/Muhammad Fajar Sodik_PIJAR.pdf` (58,565 bytes).
- SHA256: `9e28655f98f785531b814a4f83b4933eaf0016ad0a4fccfc3c30d7437d6dbff6`. Rechecked unchanged.
- Stable slug: `pijar-olimpiade-siswa-cerdas-2022`. New credential; no existing record match.
- Exact relevant title: SERTIFIKAT APRESIASI.
- Recommended display name: Sertifikat Apresiasi - Olimpiade Siswa Cerdas Regional II Jabodetabek dan Serang.
- Issuer: Pijar Sekolah / PT. Telkom Indonesia. Evidence: Pijar Sekolah logo; body names Pijar Sekolah and PT. Telkom Indonesia; Telkom education leader signature.
- Issue/award date: Jakarta, 23 Mei 2022; normalized issue date: `2022-05-23`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2022; recommended `issuedAt`: `2022-05-23`; sort key: `2022-05-23`. Printed signature/issue date.
- Confidence: title high; issuer high; date high; year high. Identifier: `0591/TR2/V.XXIII.2022`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Appreciation for participation; no rank or award placement stated.
- Background body/date are raster content; rendered page provides facts absent from extracted text.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 720 x 510 | landscape, 0 degrees | [1800 x 1275 PNG](../.checkpoints/certificates-2026-11-18/planner/04/page-01.png) | Landscape appreciation certificate, recipient and serial over raster background; Jakarta date 23 Mei 2022. No reverse. |

### 05. SERTIF P4.pdf

- Original: `/home/yunachz/Downloads/SERTIF P4.pdf` (241,114 bytes).
- SHA256: `7c85e2497b5d5ee0d2ea77caf6555939aa507f42a80365ef8c960566d0d184e0`. Rechecked unchanged.
- Stable slug: `electrical-training-2023`. Existing match: `src/content/credentials/electrical-training-2023.json`.
- Exact relevant title: Pelatihan Peningkatan Kompetensi Peserta Didik SMK Bidang Keahlian Teknik Kelistrikan Angkatan I Tahun 2023.
- Recommended display name: Pelatihan Peningkatan Kompetensi Peserta Didik SMK Bidang Keahlian Teknik Kelistrikan Angkatan I Tahun 2023.
- Issuer: Pusat Pelatihan dan Pengembangan Pendidikan Kota Administrasi Jakarta Timur. Evidence: Opening declaration and signed issuing-office name; body additionally names Jakarta Timur education/vocational competency center in cooperation with BPSDM Provinsi DKI Jakarta.
- Issue/award date: Jakarta, 29 Desember 2023; normalized issue date: `2023-12-29`.
- Event dates: 21 s.d 25 Agustus 2023; normalized range: `2023-08-21` to `2023-08-25`.
- Year: 2023; recommended `issuedAt`: `2023-12-29`; sort key: `2023-12-29`. Actual issue date; event in August 2023.
- Confidence: title high; issuer high; date high; year high. Identifier: `429/PN.04.01`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Document heading SURAT TANDA TAMAT PELATIHAN; 40 jam pelatihan.
- The year 2022 near top belongs to a governor regulation; 19 April 2006 is birth date. Neither is certificate date.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842 x 595.4 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/05/page-01.png) | Landscape training completion letter; 40 hours; issue 29 December 2023 and event 21-25 August 2023. |
| 2 | 842 x 595.4 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/05/page-02.png) | Meaningful landscape reverse: DAFTAR MATA PELATIHAN, general/core/supporting subjects plus signed P4 official. Preserve. |

### 06. Muhammad Fajar Sodik (4).pdf

- Original: `/home/yunachz/Downloads/Muhammad Fajar Sodik (4).pdf` (215,294 bytes).
- SHA256: `9f11dd01c8e4060ef1a6145d4dabcc9dbd245007a806264ed8cc1685b661bf98`. Rechecked unchanged.
- Stable slug: `startup-101-panitia-2025`. New credential; no existing record match.
- Exact relevant title: SERTIFIKAT PENGHARGAAN.
- Recommended display name: Seminar Start-Up 101 Tahun 2025 (Panitia).
- Issuer: Himpunan Mahasiswa Teknik Elektro (HMTE) UPN Veteran Jakarta. Evidence: Organizer explicitly named in body; program coordinator, HMTE chair and event-chair signatures.
- Issue/award date: Not separately printed; normalized issue date: `None`.
- Event dates: 17 Oktober 2025; normalized range: `2025-10-17` to `2025-10-17`.
- Year: 2025; recommended `issuedAt`: `None`; sort key: `2025-10-17`. Explicit seminar date, not an issue date.
- Confidence: title high; issuer high; date high; year high. Identifier: `014/SRT-PAN/STARTUP101/UN61/HMTE/X/2025`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Role Sebagai Panitia; theme Igniting the Spirit of Campus Technopreneurship.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842.25 x 595.5 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/06/page-01.png) | Landscape committee appreciation certificate; 17 October 2025 seminar date, role and three signatures. No reverse. |

### 07. Fajar.pdf

- Original: `/home/yunachz/Downloads/Fajar.pdf` (363,142 bytes).
- SHA256: `0abe8cc9f183c141c275cd11ed3ff336600d80602ae6f33e9b02e674d2228760`. Rechecked unchanged.
- Stable slug: `astra-honda-sdgs-future-leaders-2026`. New credential; no existing record match.
- Exact relevant title: Program Astra Honda SDGs Future Leaders 2026 - Tingkat Regional.
- Recommended display name: Astra Honda SDGs Future Leaders 2026 - Tim Terbaik 1 Tingkat Regional.
- Issuer: Wahana Artha / Honda. Evidence: Visible Wahana Artha and Honda logos; Michael C. Soekamto, Chief Of Coorporate Affair, signs. Exact issuing legal entity not stated.
- Issue/award date: Not separately printed; normalized issue date: `None`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2026; recommended `issuedAt`: `2026`; sort key: `None`. Explicit program year only; place after dated 2026 items without implying within-year chronology.
- Confidence: title high; issuer medium (visible brands only); date high-year-only; year high. Identifier: `None`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Recipient Muhammad Fajar Sodik, KARSA TIM, Universitas Pembangunan Nasional Veteran Jakarta.
- Tim Terbaik 1 explicitly printed; no day/month anywhere on page. Never infer January 1 or date from PDF metadata.
- Issuer exact corporate legal name remains uncertain; use visible brand labels or omit issuer field.
- No usable text layer; manual visual transcription is extraction fallback.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/07/page-01.png) | Single landscape scanned certificate with Tim Terbaik 1 regional recognition and program year 2026; no issue or event day/month; CamScanner footer. No reverse. |

### 08. certificate-preview-25-47 (1).pdf

- Original: `/home/yunachz/Downloads/certificate-preview-25-47 (1).pdf` (7,584,496 bytes).
- SHA256: `d9e6590317d98c58f62dcea327f64fc6754083f620facb005912829ca7838f68`. Rechecked unchanged.
- Stable slug: `fnc-robot-transporter-2026`. New credential; no existing record match.
- Exact relevant title: Nasional Fun and Challenge Robotic & Coding Competition ke -14 kategori Robot Transporter (Universitas).
- Recommended display name: Nasional Fun and Challenge Robotic & Coding Competition ke-14 - Robot Transporter (Peserta).
- Issuer: Robotika Nusantara. Evidence: Body explicitly says Robotika Nusantara in cooperation with SEAMEO QITEP in Science and STEI Institut Teknologi Bandung; Robotika founder and SEAMEO director signed.
- Issue/award date: Bandung, 26 April 2026; normalized issue date: `2026-04-26`.
- Event dates: Kamis - Minggu, 23 - 26 April 2026; normalized range: `2026-04-23` to `2026-04-26`.
- Year: 2026; recommended `issuedAt`: `2026-04-26`; sort key: `2026-04-26`. Printed signature/issue date and event end agree.
- Confidence: title high; issuer high; date high; year high. Identifier: `CERT-FNC-2026-0047`.
- Full page count: 1. All pages visually inspected; no blank page or duplicate credential.
- Printed role PESERTA; not a competition win. File name containing preview is not a demo indicator.
- Event at Mall Festival Citylink. No usable text layer; facts manually read from rendered page.
- Distinct from Technocorner 2025 participant certificate despite shared Robot Transporter topic.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 1190.55 x 841.89 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/08/page-01.png) | Full landscape participant certificate, numbered CERT-FNC-2026-0047, date/event range, QR signatures, organizer/supporter logos. No reverse. |

### 09. Muhammad Fajar Sodik (5).pdf

- Original: `/home/yunachz/Downloads/Muhammad Fajar Sodik (5).pdf` (2,626,156 bytes).
- SHA256: `75298749c1390906b90b4685dbabefcc5f0b48fd6a93ff198397b9652a8f83df`. Rechecked unchanged.
- Stable slug: `autocad-electrical-2025`. New credential; no existing record match.
- Exact relevant title: AutoCad Electrical software training.
- Recommended display name: AutoCad Electrical Software Training (HMTE UPNVJ).
- Issuer: HMTE UPNVJ. Evidence: Program organized by HMTE UPNVJ explicitly stated; program coordinator, HMTE chair and BMKG instrument engineer signatures.
- Issue/award date: Not separately printed; normalized issue date: `None`.
- Event dates: Held from July 12 to July 20, 2025.; normalized range: `2025-07-12` to `2025-07-20`.
- Year: 2025; recommended `issuedAt`: `None`; sort key: `2025-07-20`. Explicit training end; VIII in certificate identifier is not an exact issue date.
- Confidence: title high; issuer high; date high; year high. Identifier: `019/SRT-PES/PROPELSOFTWARE/UN61/HMTE/VIII/2025`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Certificate of Completion; 15 total course hours on reverse.
- BMKG is a signatory affiliation, not the stated program organizer.
- Distinct from 2026 AutoCAD course; keep both records.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842.25 x 595.5 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/09/page-01.png) | Landscape Certificate of Completion for AutoCad Electrical, event 12-20 July 2025. |
| 2 | 842.25 x 595.5 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/09/page-02.png) | Meaningful landscape reverse: five training-material rows, each three hours, total 15. Preserve. |

### 10. 2-17-18.pdf

- Original: `/home/yunachz/Downloads/2-17-18.pdf` (192,188 bytes).
- SHA256: `5bfc7798b3e40a7f55aed20d137b9c0e21900050f9dbbc20b5e4980722c68d2c`. Rechecked unchanged.
- Stable slug: `autocad-industrial-2026`. New credential; no existing record match.
- Exact relevant title: Program Pelatihan Software 2026 "From Concept to Adept: Training AutoCAD for Industrial Applications".
- Recommended display name: From Concept to Adept: Training AutoCAD for Industrial Applications (2026).
- Issuer: Himpunan Mahasiswa Teknik Elektro Universitas Pembangunan Nasional Veteran Jakarta. Evidence: Organizer fully named in body; program coordinator, HMTE chair and course-chair signatures.
- Issue/award date: Not separately printed; normalized issue date: `None`.
- Event dates: Jakarta, 25 Juli - 2 Agustus 2026; normalized range: `2026-07-25` to `2026-08-02`.
- Year: 2026; recommended `issuedAt`: `None`; sort key: `2026-08-02`. Printed training range end; no separate issue date.
- Confidence: title high; issuer high; date high; year high. Identifier: `010/SRT-PEMB/PROPELSOFTWARE/UN61/HMTE/VII/2026`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Heading SERTIFIKAT KEHORMATAN and role SEBAGAI PESERTA; certificate number PEMB does not override explicit participant role.
- Both PDF pages portrait with large white margins around readable landscape certificate artwork; never rotate text sideways.
- No usable text layer; facts manually transcribed from render. Preserve full portrait pages in popup and original download.
- Separate from 2025 AutoCad Electrical training.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 595 x 842 | portrait, 0 degrees | [1272 x 1800 PNG](../.checkpoints/certificates-2026-11-18/planner/10/page-01.png) | Portrait PDF page embedding landscape participant certificate with white top/bottom margins; event 25 July-2 August 2026. |
| 2 | 595 x 842 | portrait, 0 degrees | [1272 x 1800 PNG](../.checkpoints/certificates-2026-11-18/planner/10/page-02.png) | Meaningful portrait reverse, also landscape inset: five training-material rows (relay logic, electrical diagrams, AutoCAD drafting, advanced CAD, final project), three hours each; total 15. |

### 11. 97_Muhammad Fajar Sodik.pdf

- Original: `/home/yunachz/Downloads/97_Muhammad Fajar Sodik.pdf` (5,304,815 bytes).
- SHA256: `154c3c48b26d349267ebd60cdccf2d51cd2c63dad6f027ff62c7d6597088a9b0`. Rechecked unchanged.
- Stable slug: `samsung-code-kickstart-2026`. New credential; no existing record match.
- Exact relevant title: Stage 1: Code Kickstart - Python Programming.
- Recommended display name: Samsung Innovation Campus - Stage 1: Code Kickstart - Python Programming.
- Issuer: PT Samsung Electronics Indonesia. Evidence: Samsung Innovation Campus branding; Head of Corporate Social Responsibility, PT Samsung Electronics Indonesia signs.
- Issue/award date: Awarded on October 31, 2026; normalized issue date: `2026-10-31`.
- Event dates: conducted from August 27 to September 26, 2026; normalized range: `2026-08-27` to `2026-09-26`.
- Year: 2026; recommended `issuedAt`: `2026-10-31`; sort key: `2026-10-31`. Award date; Batch 8 - 2026/2027 label is not 2027 issue year.
- Confidence: title high; issuer high; date high; year high. Identifier: `001/SEIN-CC-SIC8/CP/Mahasiswa/2026-2027/1736`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Certificate of Completion; actual award year 2026 despite 2026/2027 batch label.
- Reverse total 26 learning hours; assessments printed as Post Test 90, Coding Live Test 100, Individual Final Score 96, Team Final Score 79. Do not infer assessment methodology beyond source.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842.25 x 595.5 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/11/page-01.png) | Landscape Certificate of Completion, Stage 1 Python, event 27 August-26 September 2026, award 31 October 2026. |
| 2 | 842.25 x 595.5 | landscape, 0 degrees | [1800 x 1273 PNG](../.checkpoints/certificates-2026-11-18/planner/11/page-02.png) | Meaningful landscape reverse: 13 learning sessions, 26 total hours, performance-assessment weights/scores. Preserve. |

### 12. SERTIFIKAT LSK PPSDM KBTKE.pdf

- Original: `/home/yunachz/Downloads/SERTIFIKAT LSK PPSDM KBTKE.pdf` (613,194 bytes).
- SHA256: `5d3c1d096139c1ddd3e3ed2c871decce38ce4704be72ad7603cdc4f6ae4e8fe9`. Rechecked unchanged.
- Stable slug: `lsk-kebtke`. Existing match: `src/content/credentials/lsk-kebtke.json`.
- Exact relevant title: Sertifikat Kompetensi.
- Recommended display name: Sertifikat Kompetensi LSK PPSDM KEBTKE.
- Issuer: Lembaga Sertifikasi Kompetensi PPSDM KEBTKE. Evidence: Full letterhead under Kementerian Energi dan Sumber Daya Mineral Republik Indonesia; Name LSK PPSDM KEBTKE by dated signature.
- Issue/award date: 28 November 2023; normalized issue date: `2023-11-28`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2023; recommended `issuedAt`: `2023-11-28`; sort key: `2023-11-28`. Printed issue date; fixed third by user request.
- Confidence: title high; issuer high; date high; year high. Identifier: `5078.V.08.M021.11.2023`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Profession: Asisten Pelaksana Pembangunan dan Pemasangan Pemanfaatan tenaga listrik. Description: Membantu melaksanakan pekerjaan pembangunan dan pemasangan instalasi pemanfaatan tenaga listrik.
- Qualification F.43.142.01.KUALIFIKASI.1.MANTEL; registration 67805.1.2023.
- Correct issuer spelling KEBTKE comes from page; filename KBTKE is not authoritative.
- Printed validity three years from issue; record only source statement, no invented expiry-day or current-validity badge.
- No text layer; facts read visually from scan.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/12/page-01.png) | Landscape scanned competency certificate; issue 28 November 2023, occupation, qualification, photograph, QR and signature. |
| 2 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/12/page-02.png) | Meaningful reverse despite large empty area: RINCIAN UNIT KOMPETENSI, main unit Membantu Pelaksanaan Pembangunan dan Pemasangan Instalasi Pemanfaatan Tenaga Listrik, code F.43.142.00.001.1; optional section has no listed unit. Not blank. |

### 13. SERTIFIKAT ASTON.pdf

- Original: `/home/yunachz/Downloads/SERTIFIKAT ASTON.pdf` (687,342 bytes).
- SHA256: `46403932b965574e5a65809c093fa35d8720a93491a9ff9ed8269f1f9a8ca040`. Rechecked unchanged.
- Stable slug: `aston-ojt`. Existing match: `src/content/credentials/aston-ojt.json`.
- Exact relevant title: CERTIFICATE ON THE JOB TRAINEE.
- Recommended display name: ASTON Kemayoran City Hotel On The Job Training.
- Issuer: ASTON Kemayoran City Hotel. Evidence: Hotel letterhead, body and General Manager signature.
- Issue/award date: Jakarta, April 24th, 2023; normalized issue date: `2023-04-24`.
- Event dates: October 24th 2022 - April 23th 2023; normalized range: `2022-10-24` to `2023-04-23`.
- Year: 2023; recommended `issuedAt`: `2023-04-24`; sort key: `2023-04-24`. Actual issue date; fixed second by user request.
- Confidence: title high; issuer high; date high; year high. Identifier: `None`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Engineering placement; source says On The Job Trainee. Preserve established record slug/name if preferred.
- The ending ordinal April 23th is source spelling; normalize numeric date to 2023-04-23 without reproducing typo in metadata.
- No text layer; read visually from both scanned pages.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/13/page-01.png) | Landscape scanned training certificate; Engineering, period 24 October 2022-23 April 2023; issue 24 April 2023. |
| 2 | 842 x 595 | landscape, 0 degrees | [1800 x 1272 PNG](../.checkpoints/certificates-2026-11-18/planner/13/page-02.png) | Meaningful reverse: PERFORMANCE EVALUATION. Job Knowledge B, Quantity of Work A, Character B, Personality A, Courtesy A, Personal Appearance B, Attendance A; SCORE TOTAL 4.0 (A), grading legend and two signatures. Preserve source table without recomputing score. |

### 14. BNSP SERTIFIKAT.pdf

- Original: `/home/yunachz/Downloads/BNSP SERTIFIKAT.pdf` (879,223 bytes).
- SHA256: `721cda9f9e8eab57d50ed7d6596bf0d0e9f6e5ca914e201da756d732be844a04`. Rechecked unchanged.
- Stable slug: `plc-maintenance`. Existing match: `src/content/credentials/plc-maintenance.json`.
- Exact relevant title: Pelaksana Madya Pemeliharaan Instrumen Control Berbasis PLC.
- Recommended display name: Middle Implementer of Maintenance of PLC Based Control Instruments (BNSP).
- Issuer: Lembaga Sertifikasi Profesi SMKN 5 Jakarta, atas nama Badan Nasional Sertifikasi Profesi (BNSP). Evidence: BNSP authority heading; LSP SMKN 5 JAKARTA explicitly issues on behalf of BNSP.
- Issue/award date: Jakarta, 14 Juni 2024 / Jakarta, June 14th 2024 (front); normalized issue date: `2024-06-14`.
- Event dates: Not separately printed; normalized range: `None` to `None`.
- Year: 2024; recommended `issuedAt`: `2024-06-14`; sort key: `2024-06-14`. Front issue date agrees in Indonesian/English; fixed first by user request.
- Confidence: title high; issuer high; date medium-day-high-year; year high. Identifier: `43211 7412 0 0001313 2024`.
- Full page count: 2. All pages visually inspected; no blank page or duplicate credential.
- Area Perakit Peralatan Listrik / Assembler of Electrical Equipment; English qualification matches existing title.
- Date inconsistency: reverse Indonesian line visibly reads Jakarta, 1 Juni 2024, while reverse English line says June 14th 2024. Both front lines say 14 June 2024. Recommend front issue date, explicitly retain conflict; do not claim all four lines agree.
- Printed validity three years; no inferred expiry or validity badge.
- No text layer; facts transcribed visually from both scanned pages.

| Page | PDF dimensions (pt) | Orientation / rotation | Render | Visual result |
| --- | --- | --- | --- | --- |
| 1 | 595 x 842 | portrait, 0 degrees | [1272 x 1800 PNG](../.checkpoints/certificates-2026-11-18/planner/14/page-01.png) | Portrait scanned BNSP competence certificate; full bilingual qualification, front issue 14 June 2024, three-year validity statement, LSP signature. |
| 2 | 595 x 842 | portrait, 0 degrees | [1272 x 1800 PNG](../.checkpoints/certificates-2026-11-18/planner/14/page-02.png) | Meaningful portrait reverse: six competency units (electronics K3; DC power-supply construction/installation; DC supply operation; motor/control operation; motor/control construction/installation; PLC operation), photograph and signatures. Reverse bilingual date conflict retained. |
