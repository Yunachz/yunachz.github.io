# Profile refresh source inventory - 18 November 2026

Status: **COMPLETE: planner source inventory only.** Both pages of the supplied CV and all five supplied experience PNGs were visually inspected. All five current public engineering repositories were audited at pinned commits through their README, complete recursive tree and relevant code. This inventory does not certify the implementer's changing candidate, browser QA, or release.

Planner owns this document and `.checkpoints/profile-refresh-2026-11-18/planner/`. No application files, original Downloads files, Git index/history, repository settings or publication were changed by the planner. Other workers edit the same workspace; `current-content-snapshot.json` is an observation during concurrent implementation, not a frozen pre-task application identity.

## Sources and evidence

- Governing scope: `PROFILE-REFRESH-2026-11-18-BRIEF.md` and `CHECKPOINT-PROFILE-REFRESH.md`.
- Relevant current sources read: `CONTENT-GUIDE.md`, certificate/competition checkpoints and implementation handovers, `V8-RELEASE.md`, `V6-CURRENT-HANDOVER.md` (historical), initial profile design review; current profile/contact/settings, education, all experience/project/skill/group/software records, schema, homepage CV/gallery rendering, CV interaction references, validators/tests, package/Astro config and existing Pages workflow. No unrelated full historical re-audit was performed. No applicable AGENTS.md was found in the searched project/agent roots.
- New original: `/home/yunachz/Downloads/Short_CV_Muhammad Fajar Sodik (1).pdf`, **106215 bytes**, SHA256 **`6de6b2b9c53c01a59183b34b5c01a0bd669d09199c679ce2ab9e8d7fd233330f`**. English, two pages. PDF skill used: Poppler `pdfinfo`, `pdftotext -layout`, `pdftoppm -r 120 -png`, followed by actual image inspection of both complete pages.
- Durable PDF evidence: `planner/cv-pdfinfo.txt`, `cv-text.txt`, `cv-page-1.png`, `cv-page-2.png`; original image/PDF manifest: `planner/local-source-manifest.json`.
- Public API inventory captured 2026-11-18 around 14:45 UTC (21:45 Asia/Jakarta): `planner/github/public-repositories.json`. Only public repositories from `users/Yunachz/repos` were inspected; no private-repository discovery/content was used.
- Every repository has `commit.json`, full non-truncated `tree.json`, downloaded ordinary source/doc files and `manifest.json` with blob SHA, SHA256 and commit-pinned URL. `github/audit-index.json` indexes the five. PLC additional binary/scene evidence and FIS file are saved separately; final evidence manifest indexes them.

All evidence paths in this document are relative to `.checkpoints/profile-refresh-2026-11-18/` unless prefixed with `src`, `public`, `docs`, or an absolute source path. This document's translations are authored website copy, not newly supplied documents or new evidence.

## CV facts, differences and honest fallback

Page 1 visibly confirms Muhammad Fajar Sodik, Electrical Engineering undergraduate at Universitas Pembangunan Nasional Veteran Jakarta, Jakarta, Indonesia; phone `+62 896-7121-6008`, email `mfajarsodik.work@gmail.com`, LinkedIn `linkedin.com/in/muhammadfajarsodik`, GitHub `https://github.com/Yunachz` and **GPA 3.74/4.00**. Existing contact records agree after phone normalization. Keep Indonesian native and English basic, printed on page 2; an English CV is not evidence of fluent English.

Page 1 education: UPN Veteran Jakarta, S1 Electrical Engineering, July 2024-Present; SMKN 5 Jakarta, Electrical Power Installation Techniques, July 2022-May 2024. Non-formal education is Pusat Pelatihan dan Pengembangan Pendidikan Jakarta Timur, August 2023, vocational electrical competence training, Class I of 2023. Do not infer graduation status or a semester. The old Kemala Bhayangkari education record is historical information absent from the new short CV, not proof of an error requiring deletion.

Page 1 summary supports practical exposure to electrical maintenance, PLC control, microcontrollers, circuit analysis, electrical schematics and Python. It describes machine learning, control systems and embedded systems as a growing focus. Page 1 skill list: Circuit Analysis; Electrical Schematics; Electrical Maintenance; PLC Programming; Control Systems; Microcontrollers; Sensors & Actuators; PCB Schematic Design; Python & C++; Machine Learning. No percentages, advanced/expert grade, years of mastery or commercial-deployment claims appear.

**Critical changed fact:** new Mekatronika description says **Altium**, replacing the old site's Proteus-specific account. Update active experience, PCB skill/group wording and current text summary accordingly. Preserve the old record or its source snapshot/history; do not silently treat an old Proteus statement as new-CV evidence. New CV page references are 1 or 2; old three-page `sourcePages` and certificate `sourcePage` values describe older provenance and must not be globally relabeled.

Page 2 lists seven certification names: BNSP Middle Implementer of Maintenance of PLC Based Control Instruments; Sertifikat Kompetensi LSK PPSDM KEBTKE; ASTON Kemayoran City Hotel On The Job Training; Data Analytics (Pearson IT Specialist); IC3 Digital Literacy Global Standard 6 Level 1; electrical competence training Class I 2023; Training AutoCAD for Industrial Applications. This short list does not revoke the already accepted 14 authentic website credentials.

Page 2 projects: Fuzzy Logic-Based Fire Detection & Suppression System; AI-Powered Smart Trash Bin; Fuzzy Logic-Based Smart Street Lighting (PJU); PLC-Based Multi-Level Elevator System. PJU uses BH1750/PIR, fuzzy brightness control, motion-based security detection and Telegram monitoring according to the CV; there is no corresponding repository in the current public list. PJU supports CV-based skill copy, not a fabricated GitHub project/link. Page 2 achievement: Astra Honda SDGs Future Leaders 2026, Juara 1 Regional Jakarta-Tangerang, proposal for a solar-powered hybrid coffee dryer with temperature/humidity control. Retain accepted competition's concept/proposal status; no invented built or tested device.

### Canonical CV policy

Publish an unchanged byte copy at a new stable filename, recommended `public/assets/documents/cv-muhammad-fajar-sodik-2026-11-en.pdf`. Keep both old PDFs as historical assets. Every active preview, direct-open, download, no-JS and legacy active fallback must point to this canonical file. If both locale path fields remain for schema compatibility, they may share this path only with explicit `cvLanguage: en`; two UI choices must not imply two translations.

Recommended metadata: ID **PDF asli · Bahasa Inggris · 2 halaman**; EN **Original PDF · English · 2 pages**. Recommended fallback labels: ID **Ringkasan profil dalam bahasa Indonesia**; EN **Profile text summary in English**. Explain that Indonesian text is a translated website summary while the original download stays English. Set iframe document title/language honestly. A summary may combine current portfolio research/credentials with CV facts if labeled as a profile summary; never call it a verbatim/full CV transcript. If called a full CV text version, it must also faithfully include page 2 projects, achievement, interests and certification scope.

Update `profile.gpa`, scale metadata and active `facts.gpaValue` ID/EN strings to **3,74 / 4,00** and **3.74 / 4.00**. Old PDFs, draft/history documents and test fixtures using an example GPA are not active public facts. Audit `HomePageV3.astro`, active `v3-ui.ts`, i18n, validator, profile and CV tests. The legacy `site-ui.ts` also contains an old download filename; check whether imported into any active route before treating it as an active link. Current homepage had generated its fallback from published collections, so the supplied source must control membership/provenance deliberately.

Suggested faithful profile summary:

- ID: **Mahasiswa S1 Teknik Elektro di UPN Veteran Jakarta dengan pengalaman praktik perawatan listrik, sistem kendali PLC, dan aplikasi mikrokontroler. Saya mengembangkan kemampuan analisis rangkaian, diagram listrik, serta pemrograman Python dan C++ melalui proyek dan kegiatan organisasi, dengan minat pada sistem kendali, embedded system, IoT, dan machine learning.**
- EN: **Electrical Engineering undergraduate at UPN Veteran Jakarta with practical experience in electrical maintenance, PLC control systems, and microcontroller applications. I develop circuit analysis, electrical schematic, and Python and C++ programming skills through projects and organizational activities, with an interest in control systems, embedded systems, IoT, and machine learning.**

## Six experience records and bilingual copy map

Keep exactly these six displayed records. Editorial order below follows work, organizations, committees, research; it is not a claim of chronological priority. Preserve `startup-101`, `seminar-mosfet`, `electrical-competition` and `electrician-gathering` as drafts with their original content/assets. Their accepted certificates remain published.

| Record | Source | Dates | Role ID / EN | Visual |
| --- | --- | --- | --- | --- |
| `aston-ojt` | New CV p1, Work Experience | 2022-10 to 2023-04, range | Engineering Department (OJT) / Engineering Department (OJT) | Existing authentic ASTON credential preview; no activity photograph supplied |
| `ksm-mekatronika` | New CV p1, Organization Experience | 2024-09 to 2025-12, range | Staf Divisi Elektronik / Electronic Division Staff | Supplied `ksm mekatronik` PNG |
| `ksm-iot` | New CV p1, Organization Experience | 2026-02, ongoing | Staf Divisi Firmware / Firmware Division Staff | Supplied `ksm iot` PNG |
| `hari-listrik-webinar` | New CV p1, Committee Experience | 2025-09 to 2025-11, range | Staf Divisi PDD / PDD Division Staff | Supplied webinar PNG |
| `synergy-fest` | New CV p1, Committee Experience | 2025-10, ongoing | Staf Divisi PDD / PDD Division Staff | Supplied synergy PNG |
| Suggested `intelligent-control-research` | Explicit user addition in brief, not CV | **2026-10, ongoing** | No specific position supplied; neutral Tim riset / Research team is a descriptor | Supplied transparent UPN emblem on white canvas |

Keep the printed organization name **KSM IOT 2025** despite its February 2026 start. Keep Synergy's ongoing status despite the 2025 event name; do not invent an end date. Do not add research advisor, funding, university appointment, title, lab, methods, deliverables or measured results from a university logo.

### ASTON

Summary ID: **Praktik kerja di bagian engineering hotel, mencakup perawatan kamar dan pemeriksaan kondisi peralatan.**

Summary EN: **On-the-job training in hotel engineering, covering room maintenance and equipment-condition checks.**

Aligned details ID / EN:

1. **Melakukan perawatan preventif kamar: membersihkan AC, mengecat ulang bagian dinding yang rusak, grouting lantai, memperbaiki bagian yang rusak, dan mengaplikasikan sealant toilet.** / **Carried out preventive room maintenance: cleaning air conditioners, repainting wall defects, grouting floors, repairing damaged parts, and applying toilet sealant.**
2. **Menangani keluhan tamu terkait kamar hotel.** / **Handled guest complaints about hotel rooms.**
3. **Membantu pekerjaan staf.** / **Assisted staff with their work.**
4. **Memeriksa kondisi panel hotel, chiller dan freezer, tekanan gas, serta APAR.** / **Checked hotel panels, chillers and freezers, gas pressure, and fire extinguishers.**
5. **Melakukan perawatan area hotel saat terjadi kerusakan.** / **Carried out maintenance in hotel areas when damage occurred.**

Use `/assets/certificates/aston-ojt-preview.webp` or an authentic full page with `contain`; inspect its current recorded dimensions before reuse. This is editorial credential evidence, not an activity photo. Alt ID: **Pratinjau sertifikat OJT ASTON Kemayoran City Hotel, bukan foto kegiatan.** EN: **ASTON Kemayoran City Hotel OJT certificate preview, not an activity photograph.** Do not change certificate asset bytes or viewer behavior.

### KSM Mekatronika

Summary ID: **Mempraktikkan desain skematik PCB dengan Altium serta perakitan rangkaian berbasis mikrokontroler, sensor, dan aktuator.**

Summary EN: **Practiced PCB schematic design in Altium and circuit assembly with microcontrollers, sensors, and actuators.**

1. **Mempraktikkan desain skematik PCB dan rangkaian menggunakan Altium.** / **Practiced PCB schematic and circuit design using Altium.**
2. **Menggunakan mikrokontroler, sensor, dan aktuator untuk aplikasi elektronika.** / **Worked with microcontrollers, sensors, and actuators for electronics applications.**
3. **Mengembangkan keterampilan soldering dan perakitan rangkaian elektronik.** / **Developed practical skills in soldering and electronic circuit assembly.**

### KSM IOT 2025

Summary ID: **Mengembangkan Python untuk aplikasi embedded dan teknik, sambil mempelajari protokol mikrokontroler, integrasi IoT, dan machine learning.**

Summary EN: **Developing Python for embedded and engineering applications while exploring microcontroller protocols, IoT integration, and machine learning.**

1. **Mengembangkan kemampuan Python untuk embedded system dan aplikasi teknik.** / **Developing Python programming skills for embedded systems and engineering applications.**
2. **Mengeksplorasi protokol komunikasi mikrokontroler dan integrasi sistem IoT.** / **Exploring microcontroller communication protocols and IoT system integration.**
3. **Mempelajari konsep machine learning dan potensi penerapannya pada intelligent embedded system.** / **Studying machine learning concepts and their potential applications in intelligent embedded systems.**

### Webinar Nasional Hari Listrik 2025

Summary ID: **Menyiapkan sertifikat, plakat, template live report, dan dokumentasi webinar.**

Summary EN: **Prepared certificates, plaques, live-report templates, and webinar documentation.**

1. **Mendesain sertifikat, plakat, dan template live report.** / **Designed certificates, plaques, and live-report templates.**
2. **Melakukan dokumentasi acara.** / **Documented the event.**

### Synergy Fest 2025

Summary ID: **Membuat materi visual acara, termasuk poster, template media sosial, lanyard, dan template guide book, serta dokumentasi acara.**

Summary EN: **Creates event visuals, including posters, social media templates, lanyards, and guide-book templates, and documents the event.**

1. **Mendesain poster, template live report dan Instagram Story, lanyard, serta template guide book.** / **Designs posters, live-report and Instagram Story templates, lanyards, and guide-book templates.**
2. **Melakukan dokumentasi acara.** / **Documents the event.**

### Tim riset intelligent control system

Organization display can preserve the user's supplied name **Tim riset intelligent control system**. Category ID/EN: **Riset / Research**. Neutral role descriptor ID/EN: **Tim riset / Research team**, if the present required role field needs a value. This is not a supplied appointment. Summary ID: **Tim riset intelligent control system, Oktober 2026-sekarang.** EN: **Intelligent control systems research team, October 2026-Present.**

No activity bullets were supplied. Prefer an empty/omitted details list with no Activities disclosure for this record, using a small schema/template compatibility adjustment if needed. If the existing nonempty-details contract is deliberately retained, the only safe detail is **Periode: Oktober 2026-sekarang. / Period: October 2026-Present.** This repeats a known fact and must not become an invented research duty. `sourcePages` must not pretend that research appears in the new PDF.

## Five supplied PNGs: inspection and media map

Every row below is the unchanged source `Pasted image.png` inside `/home/yunachz/Downloads/Experience/<folder>/`. Hashes were measured from source bytes, not inferred from filenames. Output paths are recommendations for the sole implementer; no assets were imported by the planner.

| Folder / recommended output stem | Size, dimensions, mode | SHA256 |
| --- | --- | --- |
| `ksm mekatronik` / `ksm-mekatronika` | 772066 bytes; 1280x670 RGB | `125bb298572d2e53adcaccd2d1f59475d0c92fa24ada4dbd053cd2f059953100` |
| `ksm iot` / `ksm-iot` | 1714813 bytes; 1280x853 RGB | `43034803cbea35b43665ec02a270a7c5814588783a9f8d96dbf6515b376bfe6f` |
| `webinar nasional hari listrik` / `hari-listrik-webinar` | 2145245 bytes; 1600x1200 RGB | `7805aade3d7b506f325bc177070c8e275af39d88fd1cef578e99baf88e0415b2` |
| `synergy fest` / `synergy-fest` | 1086065 bytes; 1107x658 RGB | `19336684cb4c0310858f98005734224504ecc1d1549721284ce261d6b5dd1932` |
| `Tim riset intelligent control system` / `intelligent-control-research` | 42183 bytes; 300x169 RGBA | `7882a031d3bb34ba87d4379423a072b5c74b645928af9887448fe983da19fc76` |

Visual findings and proposed alt pairs:

- Mekatronika: three people in black/red uniforms beside electrical training panels in a room. ID **Tiga anggota KSM Mekatronika berfoto di dekat panel latihan kelistrikan.** EN **Three KSM Mekatronika members beside electrical training panels.** The association comes from the user's supplied folder; no individual was identified and no hardware authorship inferred.
- IoT: large group in pale blue shirts on outdoor steps, with trees and a white wall. ID **Foto kelompok KSM IOT 2025 di tangga luar ruangan.** EN **KSM IOT 2025 group photograph on outdoor steps.** This is not a workshop-action photo.
- Webinar: group indoors, mostly grey organization jackets/shirts. ID **Foto kelompok panitia Webinar Nasional Hari Listrik 2025 di dalam ruangan.** EN **Webinar Nasional Hari Listrik 2025 committee group photograph indoors.** No stage, speaker or presentation is visible.
- Synergy: group at a basketball court at sunset; a 20/25 board is visible. ID **Foto kelompok Synergy Fest 2025 di lapangan basket.** EN **Synergy Fest 2025 group photograph on a basketball court.** Do not infer event day or personal position.
- Research: UPN Veteran Jakarta emblem, transparent outside the shield; no researchers or activity. ID **Logo UPN Veteran Jakarta untuk entri tim riset intelligent control system.** EN **UPN Veteran Jakarta logo for the intelligent control systems research entry.** Must use an opaque **white** canvas in light AND dark themes, `contain` with padding, and retain the complete low-resolution emblem. A logo is not a prototype or activity photograph.

Photo `cover` is allowed only when settled desktop/mobile captures retain the relevant group. Use `contain` if cropping loses people. Preserve intrinsic proportions and record output hashes/dimensions separately. No source PNG should be overwritten. The supplied images establish visuals, not roles, dates, technical duties, or individual identity.

## Current public GitHub inventory

The API returned six public, non-fork repositories. `yunachz.github.io` is this portfolio and is excluded from the engineering showcase. The five engineering repos below are the complete current public set, ordered by latest push; this is not creation-date order. No `kafe-kekinian-pos` or PJU repo appeared. Preserve the existing POS Markdown/media as draft; do not claim the repository was deleted or made private, because the public-list observation cannot determine that.

| Repository | Observed main HEAD | Last public push UTC |
| --- | --- | --- |
| `PLC-Multi-Elevator` | `0bc602bd8689a18a162a1a8357c03212c278f5fe` | 2026-11-18 06:27:56 |
| `aquasync-ph-stabilizer` | `113f7e7fc79d7575dc87a4537dce7e50d1954bdb` | 2026-07-18 17:37:35 |
| `Fuzzy-Fire-Suppression` | `42e856a86743da871aac448eff8aceedf87aada2` | 2026-07-18 15:36:00 |
| `LoRaSentinel` | `8686f46bbd05c6c3d43c15f3c1e8e3ede4fc5686` | 2026-07-17 18:34:32 |
| `Smart-Trash-Bin` | `684064c35336bb6a64bfa010042ba934bbb1b561` | 2026-07-17 16:42:57 |

### PLC-Multi-Elevator

Primary source: [pinned README](https://github.com/Yunachz/PLC-Multi-Elevator/blob/0bc602bd8689a18a162a1a8357c03212c278f5fe/README.md). Complete tree has eight nodes: README, LICENSE, screenshot, scene, project ZIP and directories. The **single elevator / three floors** wording is explicit, despite the repository's Multi name. Siemens S7-1200 CPU 1211C DC/DC/DC is emulated in S7-PLCSIM; TIA Portal V21, LAD and Factory I/O 2.5.10 are named.

Actual code/project evidence: downloaded ZIP contains `.ap21`, `System/PEData.plf`, project index/databases, empty `src/` and supporting files. Read-only string inspection of `PEData.plf` finds START, STOP, GET FLOOR 1-3, BUTTON FLOOR 1-3, ELEVATOR UP/DOWN, DOOR FLOOR 1-3, ELEVATOR STATE SET, DOOR FUNCTION and TIMER DOOR DELAY. This corroborates stored PLC symbols/network labels, not a complete semantic LAD decompilation. Actual `.factoryio` is plain XML with exactly one Elevator proxy, three Pusher proxies and three CapacitiveSensor proxies; driver properties/mapping are saved in the derived scene audit. We did not run TIA Portal, S7-PLCSIM or the scene. The README explicitly leaves simultaneous-request service order for simulation testing.

Proposed title **Three-Floor Elevator Simulation**; slug `plc-multi-elevator`; category `control-systems`; tags Siemens S7-1200, TIA Portal V21, S7-PLCSIM, Factory I/O, LAD.

- ID summary: **Simulasi satu elevator tiga lantai dengan LAD pada Siemens S7-1200 virtual dan Factory I/O.**
- EN summary: **A single three-floor elevator simulation using LAD on a virtual Siemens S7-1200 with Factory I/O.**
- ID paragraphs: **Program PLC mengatur permintaan lantai, arah perjalanan, sensor posisi, dan aktuator pintu pada model Factory I/O. Proyek memakai TIA Portal V21 dan S7-PLCSIM.** / **Repositori menyediakan proyek TIA Portal dan scene Factory I/O. Urutan pelayanan permintaan bersamaan masih memerlukan pengujian simulasi.**
- EN paragraphs: **The PLC program handles floor requests, travel direction, position sensors, and door actuators in a Factory I/O model. The project uses TIA Portal V21 and S7-PLCSIM.** / **The repository includes the TIA Portal project and Factory I/O scene. Service order for simultaneous requests still requires simulation testing.**

Media: actual pinned `docs/factory-io-elevator.jpg`, **1920x1080**, SHA256 **`57514bba3cb6ea5114ce6c48e853ec77394a15918ee43ae1387cb992be90c320`**, 386813 bytes, visually inspected. It is a simulator screenshot, never a real installed elevator. Alt ID **Model elevator tiga lantai di Factory I/O.** EN **Three-floor elevator model in Factory I/O.** Link resources to pinned README, `tia-portal/FactoryIO_Template_S7-1200_V20_V21.zip` and `factory-io/Elevator%20Project.factoryio`. No physical installation, multi-car system, validated concurrency, safety certification, commissioned customer or quantified result is supported.

### AquaSync pH Stabilizer

Primary sources: [README](https://github.com/Yunachz/aquasync-ph-stabilizer/blob/113f7e7fc79d7575dc87a4537dce7e50d1954bdb/README.md), `firmware/aquasync_firmware.ino`, `server/app.py`, `docs/wiring.md`, prototype/wiring/dashboard images in the complete tree. Firmware defines pH ADC averaging/calibration, two L298N pump channels, hysteresis flags and a pulse-dosing state machine (`startSampling`, `tickSampling`, `checkAndDose`, `startDose`, `tickDosing`), and HTTP JSON. Flask exposes `/api/update`, `/api/data`, `/api/status` and an embedded dashboard.

- ID summary: **Pemantauan pH air berbasis ESP32 dengan pompa asam dan basa yang diatur melalui pulse dosing dan hysteresis.**
- EN summary: **ESP32 water-pH monitoring with acid and base pumps controlled through pulse dosing and hysteresis.**
- ID detail: **Firmware membaca sensor pH, mengatur dosis bertahap, dan memisahkan aktivasi kedua pompa. Dashboard Flask menampilkan pH dan status pompa.**
- EN detail: **The firmware reads a pH sensor, controls gradual dosing, and separates activation of the two pumps. A Flask dashboard displays pH and pump status.**

Keep existing authentic prototype image and `control-systems` category. Do not promise industrial/process safety, exact pH accuracy, a proven dosing volume or guaranteed absence of overdose. The firmware's example volume calculation assumes a pump flow rate; it is not measured evidence. The declared 0.5-second telemetry interval is gated around dosing and HTTP calls; omit deterministic live-rate claims.

### Fuzzy Fire Suppression

Primary sources: [README](https://github.com/Yunachz/Fuzzy-Fire-Suppression/blob/42e856a86743da871aac448eff8aceedf87aada2/README.md), `firmware/fuzzy_fire_system.ino`, `fuzzy_design/fuzzy-system.fis`; complete tree includes block/wiring diagrams and prototype photographs. Code directly reads DHT22, MQ-2 and flame sensors, preprocesses ENV from temperature/humidity, generates 125 rules and computes Mamdani min/max inference with centroid output. Fan/pump PWM and buzzer hysteresis are implemented on ESP32. The `.fis` header corroborates Mamdani, 3 inputs, 2 outputs, 125 rules, min/max/centroid.

- ID summary: **Prototipe ESP32 yang memakai logika fuzzy Mamdani untuk mengatur kipas, pompa, dan alarm dari pembacaan sensor.**
- EN summary: **An ESP32 prototype using Mamdani fuzzy logic to control a fan, pump, and alarm from sensor readings.**
- ID detail: **Sensor suhu/kelembapan, asap, dan api menjadi masukan inferensi C++ pada ESP32. Repositori memuat desain FIS, diagram pengawatan, dan dokumentasi prototipe.**
- EN detail: **Temperature/humidity, smoke, and flame sensors feed C++ inference on the ESP32. The repository includes an FIS design, wiring diagram, and prototype documentation.**

Keep `control-systems`, existing photo, ESP32/C++/Mamdani/PWM/MATLAB FIS tags. Do not present this as certified fire protection or proven real-world suppression performance. README/code comments have minor stale discrepancies: `MQ2_WARMUP_MS` is 1000 while its comment says 30 seconds; deadzone comments vary; README says FIS labels are English while the actual file still uses Indonesian labels. These do not block modest architectural copy; omit such low-level unverified claims.

### LoRaSentinel

Primary sources: [README](https://github.com/Yunachz/LoRaSentinel/blob/8686f46bbd05c6c3d43c15f3c1e8e3ede4fc5686/README.md), `firmware/node/node_sensor.ino`, `firmware/gateway/gateway_esp32.ino`, actual **`server/app.py`**, requirements and wiring/hardware/dashboard images. Nodes read DHT22 and encode a 32-byte message with eight Reed-Solomon parity bytes; LoRa 433 MHz carries it to a gateway. Gateway checks packet size, decodes and forwards JSON over Wi-Fi UDP. FastAPI validates IDs/readings, tracks node timeouts and serves `/api/data` plus dashboard. Configuration supports node IDs 1-3.

- ID summary: **Pemantauan suhu dan kelembapan DHT22 melalui LoRa, gateway ESP32, dan dashboard FastAPI.**
- EN summary: **DHT22 temperature and humidity monitoring over LoRa through an ESP32 gateway and FastAPI dashboard.**
- ID detail: **Node sensor mengirim paket LoRa dengan koreksi galat Reed-Solomon. Gateway meneruskan data melalui UDP ke server Python untuk validasi dan pemantauan.**
- EN detail: **Sensor nodes transmit LoRa packets with Reed-Solomon error correction. The gateway forwards data over UDP to a Python server for validation and monitoring.**

Keep category `iot`, existing authentic gateway photo and valid `server/app.py` source link. README's `server/server.py` run command/tree is stale; do not copy that nonexistent path. No measured range, field reliability, collision-free scheduling guarantee, or alert-delivery system was demonstrated. Designer's initial generic alert phrasing is not code evidence. Prefer “monitoring” and “telemetry.”

### Smart Trash Bin

Primary sources: [README](https://github.com/Yunachz/Smart-Trash-Bin/blob/684064c35336bb6a64bfa010042ba934bbb1b561/README.md), `vision/inference.py`, `firmware/smart-trash-bin-esp32.ino`, `server/app.py`, model `metadata.json`/`class_names.json`, complete tree with model artifacts, diagrams, training-result screenshots and hardware image. Python imports EfficientNet-B3/PyTorch/OpenCV, loads a checkpoint, captures/preprocesses camera frames, applies blur filtering and weighted voting, and publishes results over MQTT. **Inference runs on the PC**, not ESP32. ESP32 code uses ultrasonic sensors/HX711 load cell, MQTT request/result handling, a servo, and FreeRTOS tasks. Firmware sends bin fill percentages over HTTP; Flask displays them.

- ID summary: **Klasifikasi gambar sampah dengan EfficientNet-B3 di PC, terhubung melalui MQTT ke ESP32 untuk menggerakkan tutup kompartemen.**
- EN summary: **Waste-image classification with EfficientNet-B3 on a PC, connected over MQTT to an ESP32 that operates compartment lids.**
- ID detail: **Sistem menggabungkan inferensi Python, sensor ultrasonik dan load cell, aktuasi servo, serta dashboard Flask untuk pemantauan kapasitas.**
- EN detail: **The system combines Python inference, ultrasonic sensors and a load cell, servo actuation, and a Flask dashboard for fill-level monitoring.**

Keep `iot` and `machine-learning`, existing authentic hardware collage, ESP32/EfficientNet-B3/PyTorch/MQTT/Flask tags. Ten model labels are listed in metadata; firmware routes `biological` to one side and other classes to the other. Do not imply ten physical compartments. README's 96.17% test accuracy and metadata `0.9616639477977161` are author-reported offline model results; no dataset/split/training reproduction was audited. Omit the metric from refreshed public copy rather than imply measured deployment accuracy, model training mastery or performance independently verified here. Model checkpoint was not loaded or executed.

## Skill/source/proficiency map

Use the four existing group architecture and preserve the software tab as an independently sourced list. Do not hardcode the old count of ten skills if legitimate current skills are added or old specifics are drafted. Every published skill needs one group and every chip needs a valid skill reference. `projectSlugs` must reference published records; remove POS references from active skills when POS becomes draft. No proficiency scores are supported.

| Proposed skill / chip ID + EN | Specific supporting source | Honest scope/proficiency wording | Group / project references |
| --- | --- | --- | --- |
| Analisis rangkaian / Circuit analysis | New CV p1 skills and summary; project wiring/FIS sources | Studied/applied through coursework and projects; no mastery grade | Electrical & Control; fuzzy-fire-suppression if describing its wiring |
| Diagram listrik / Electrical schematics | New CV p1; Fuzzy `docs/images/02_wiring_schematic.png`, AquaSync `docs/wiring.md`, LoRa wiring docs | Reading/design practice, supported diagrams; no licensed-engineer claim | Electrical & Control; fuzzy-fire-suppression, aquasync-ph-stabilizer, lora-sentinel |
| Perawatan listrik / Electrical maintenance | New CV p1 skill and five ASTON OJT duties | Practical OJT maintenance and equipment checks, not independent commissioning | Electrical & Control; no forced GitHub link |
| Pemrograman PLC / PLC programming | New CV p1 skill, p2 elevator; PLC README, stored symbols and scene | LAD control and simulation with Siemens S7-1200/TIA Portal/S7-PLCSIM | Electrical & Control; plc-multi-elevator |
| Sistem kendali / Control systems | New CV p1; PLC scene/README, Fuzzy `computeOutputs`, AquaSync `checkAndDose` | Applied prototype/simulation control logic, not broad industrial expertise | Electrical & Control; plc-multi-elevator, fuzzy-fire-suppression, aquasync-ph-stabilizer |
| Mikrokontroler / Microcontrollers | New CV p1; actual `.ino` firmware across four embedded repos | ESP32 sensor/actuator firmware in project work | Embedded & Electronics; four embedded project slugs |
| Sensor dan aktuator / Sensors & actuators | New CV p1 Mekatronika + skills; DHT/MQ2/flame/pH/HC-SR04/HX711/servo code | Connecting and reading sensors, driving actuators in prototypes | Embedded & Electronics; four embedded project slugs |
| Soldering dan perakitan / Soldering & circuit assembly | New CV p1 Mekatronika | Practiced soldering and electronic circuit assembly; no manufacturing-grade claim | Embedded & Electronics |
| Skematik PCB dengan Altium / PCB schematics with Altium | **New CV p1 Mekatronika explicitly names Altium** | Practiced schematic/circuit design; no unsupported multilayer PCB or fabrication expertise | Embedded & Electronics; no invented Altium repo |
| Komunikasi IoT / IoT communication | New CV p1 IoT; LoRa encode/decode/UDP firmware; Trash MQTT/HTTP | Exploring protocols and integrating documented LoRa/MQTT/HTTP/UDP project paths | Embedded & Electronics; lora-sentinel, smart-trash-bin, aquasync-ph-stabilizer |
| Python / Python | New CV p1 skills/IoT; Trash `vision/inference.py`; LoRa/AquaSync/Trash server code | Developing Python through inference and monitoring applications | Programming & Data; smart-trash-bin, lora-sentinel, aquasync-ph-stabilizer |
| C++ / C++ | New CV p1 Python & C++; actual Arduino `.ino` code, Fuzzy inference functions | Microcontroller programming in projects; no advanced-systems claim | Programming & Data; four embedded project slugs |
| Dasar machine learning / Machine learning basics | New CV p1 IoT “studying”; Trash Python EfficientNet-B3 checkpoint/inference path | Learning concepts and applying image-classification inference, not claiming model research/training expertise | Programming & Data; smart-trash-bin |
| Logika fuzzy / Fuzzy logic | New CV p2 Fire/PJU; actual FIS + C++ `generateRules`/`computeOutputs` | Project application of Mamdani inference; keep as control skill or supported chip | Electrical & Control; fuzzy-fire-suppression |
| Desain visual dan dokumentasi / Visual design & documentation | New CV p1 Webinar and Synergy duties | Event certificate/poster/template/lanyard/guide-book design and event documentation | Media & Documentation; no need to invent software |

Media group should not lose supported committee design/documentation merely because the page 1 skills column is technical. The new CV says event documentation but does not specify video editing software or professional cinematography. Use “event documentation” for new-CV-only copy; older supported photo/video history can stay archived.

Software proof: **Altium** (new CV p1); **TIA Portal V21**, **S7-PLCSIM**, **Factory I/O** (new CV p2/PLC README/scene/archive); **Arduino IDE** (README setup for actual `.ino` projects); **MATLAB Fuzzy Logic Toolbox** (Fuzzy README and `.fis`). A software name does not imply mastery. Existing **Proteus**, **STM32Cube**, **Fusion** records are historical user data not independently evidenced by this new CV/five repos; preserve records/assets/history and do not promote them as newly verified skill claims. AutoCAD training is new-CV p2 certification and accepted certificate evidence, not proof of broad professional CAD proficiency. Flask/FastAPI/PyTorch/OpenCV/MQTT can be supported project tags or modest applied tooling, not invented certifications.

## Preservation, conflicts and implementation acceptance handover

1. Original Downloads PDF/PNGs remain unchanged; final source-hash recheck is recorded in planner evidence. Preserve old CV PDFs and all historical/untracked/ignored materials. No planner staging/commit/push occurred.
2. Current accepted certificate result remains **14 real records, 21 pages, 14 original PDFs**, with 6+6+2 cards and multipage viewer/download behavior. Current competition result remains **3 real events, 9 images**, page 1 of 1 visibly disabled at both ends. Their historical no-publication text is superseded only by the governing new user authorization; planner has no release role.
3. Preserve About lanyard/effects/Fade ownership and manual experience gallery. Content dimensions and research `contain`/white background may need bounded data/style support; no new animation engine is part of this task.
4. Current-content conflicts requiring implementer handling: old GPA 3.72, old Proteus-specific Mekatronika/PCB copy, two-PDF language implication, nine displayed experience records, missing research, stale POS public entry and old tests that require every baseline record published. Preserve the records but update assertions to separate preservation from active publication. Old test fixtures/example GPAs do not require factual rewriting.
5. Source-derived limits are deliberate: no research duties/title, no physical PLC elevator, no multi-car/concurrent-service proof, no live hardware tests, no reproducible model-accuracy proof, no LoRa range guarantee, no PJU GitHub link. These are content boundaries, not unresolved source blockers.
6. Implementer owns import/output hashes, current source/build identity, validation, native CV/download/fallback/locale/no-JS QA, six-slide gallery keyboard/touch/rapid navigation, white-logo screenshots, routes/filters/skills, certificate/competition preservation smoke and release. Designer must review fresh rendered candidate; this inventory is not design acceptance. Coordinator owns final release gate.

Planner completion has no remaining source blocker. The binary PLC project limits direct LAD semantic verification, which is explicitly disclosed; architectural claims are supported by CV/README, scene XML, stored project symbols and actual screenshot. No code from the inspected repositories was executed.
