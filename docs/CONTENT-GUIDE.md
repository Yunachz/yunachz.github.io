# Panduan konten V5

Astro membangun halaman dari data Markdown dan JSON di src/content/. Penambahan entri pada koleksi yang sudah ada tidak memerlukan perubahan layout. Setiap teks yang tampil harus tersedia dalam bahasa Indonesia dan Inggris dengan makna yang setara. Jangan menambahkan jabatan, hasil ukur, tingkat kemahiran, penerbit, tanggal, dokumen, atau fakta lain yang belum didukung sumber.

## Proyek

Buat satu file Markdown di src/content/projects/. Struktur frontmatter ringkas:

    slug: pengatur-suhu
    title: Nama proyek yang benar
    categoryIds:
      - control-systems
    copy:
      id:
        summary: Ringkasan singkat.
        paragraphs:
          - Penjelasan berdasarkan dokumentasi proyek.
        imageAlt: Perangkat yang terlihat pada foto proyek.
      en:
        summary: Short summary.
        paragraphs:
          - Explanation supported by project documentation.
        imageAlt: Device shown in the project photograph.
    media:
      src: /assets/projects/pengatur-suhu.webp
      width: 1280
      height: 720
      kind: photo
    draft: true
    order: 100
    tags:
      - ESP32
    repositoryUrl: https://github.com/Yunachz/nama-repositori

Tambahkan delimiter frontmatter Markdown di awal dan akhir header tersebut. Slug harus unik dan lowercase-kebab-case. Judul wajib nonkosong dan maksimal 88 karakter. categoryIds merujuk ID yang ada di src/lib/project-categories.json; kategori baru perlu label ID/EN di registry. Label kartu, dialog, arsip, dan halaman proyek dihasilkan dari registry tersebut, sehingga project tidak menyimpan categoryLabel duplikat. Jangan memakai label bebas atau memetakan kategori baru ke label lain. Salinan paragraf ID dan EN harus memiliki jumlah yang sama.

Proyek baru menjadi draft secara default. Tetapkan draft: false setelah konten dan sumbernya siap untuk ditampilkan. Proyek terbit ditampilkan di carousel dan arsip. featured serta order mengatur urutan; featured tidak membatasi jumlah proyek publik. Tags opsional. repositoryUrl, demoUrl, dan sourceLinks memakai URL HTTPS.

Media bertipe photo harus berasal dari aset proyek di public/assets/projects/. Media bertipe placeholder disimpan di public/assets/placeholders/ dan harus diberi alt text yang menerangkan bahwa ilustrasi bersifat sementara, bukan bukti prototipe. Simpan file terlebih dahulu, lalu isi jalur, lebar, tinggi intrinsik, dan alt text. Gunakan aset lokal; jangan memakai / sebagai src gambar. Untuk mengganti ilustrasi, letakkan foto dokumentasi sebenarnya di direktori koleksi yang sesuai lalu perbarui src, dimensi, kind, dan alt text.

## Koleksi dan field

| Koleksi | Lokasi | Field utama |
| --- | --- | --- |
| Profil dan kontak | src/content/site/*.json | Profile berisi nama, lokasi, GPA, bahasa, salinan ID/EN, portrait, dan cvByLocale. Contact berisi tautan nyata dan email. |
| Keahlian | src/content/skills/*.json | categoryId, salinan title/shortLabel/summary ID/EN, media, projectSlugs, order, draft. |
| Grup kemampuan | src/content/skill-groups/*.json | copy.title/shortLabel/summary ID/EN, skillIds, chips berlabel bilingual, order, draft. |
| Software | src/content/software/*.json | name, icon lokal, monogram fallback, order, draft. Nama dan ikon tidak menyatakan tingkat kemahiran atau sertifikasi. |
| Pengalaman | src/content/experience/*.json | organization, dates, salinan category/role/summary/details/imageAlt ID/EN, media, order, draft. Jumlah detail ID/EN harus sama. |
| Kompetisi | src/content/competitions/*.json | order, draft, isDummy, outcome; copy.title/status/description ID/EN; photos berurutan dengan src, dimensi intrinsik, kind, alt ID/EN, dan fit opsional cover/contain. |
| Pendidikan | src/content/education/*.json | institution, dates, salinan program/summary ID/EN, order, draft. Formal dan nonformal dibedakan oleh categoryId. |
| Sertifikat | src/content/credentials/*.json | name, media pratinjau, pages berurutan, document PDF asli, order, draft; issuer, issuedAt, verifyUrl hanya jika sumber mendukungnya. Kartu membuka dialog seluruh halaman dengan judul yang sama. |
| Media contoh sertifikat | src/content/credential-samples/*.json | sample:true, placeholder media, order, draft. Koleksi ini terpisah dari rekaman sertifikat, CV, dan metadata kredensial. |

Semua koleksi berbasis record memakai draft true secara default pada schema, kecuali frontmatter proyek yang menentukan draft dengan default sama. Hanya entri draft false yang tampil. Slug record JSON berasal dari nama file. Urutan default 100; order lebih kecil tampil lebih awal.

Setiap periode memakai dates.start dengan format YYYY-MM. dates.kind adalah range, ongoing, atau single. Hanya range memiliki dates.end. Jangan menyimpulkan tanggal, kelulusan, posisi kerja, atau ketersediaan dari label desain.

### Kompetisi dan pencapaian

Tiga kompetisi nyata saat ini berurutan Astra Honda SDGs Future Leaders 2026 (`winner`, Juara 1 Regional), FNC 2026 — Robot Transporter (`participant`), lalu Technocorner 2025 — Transporter Competition (`participant`). Fakta, salinan bilingual, urutan sembilan gambar, serta batas klaim ada di `docs/COMPETITION-INVENTORY.md`. Penghargaan Astra didukung pernyataan pengguna dan sertifikat `Tim Terbaik 1` tingkat regional. Kedua kegiatan lain tidak meraih penghargaan menurut pengguna; sertifikatnya mendukung partisipasi, bukan finalis atau peringkat. Jangan menyimpulkan cabang sumo dari bentuk arena Technocorner, spesifikasi robot dari foto, atau perangkat yang sudah dibuat/diuji dari render konsep pengering Astra.

Rekaman nyata memakai `isDummy: false`, `draft: false`, dan gambar dokumentasi `kind: photo` di `public/assets/competitions/`. Simpan dimensi intrinsik hasil optimasi dan alt ID/EN yang akurat. `photos` mengikuti urutan editorial, bukan urutan alfabet nama file; foto/render dan sertifikat boleh berada dalam satu deck. `fit` opsional memakai `cover` secara default; gunakan `contain` untuk sertifikat dan gambar berlabel agar isi lengkap terlihat. Salinan sumber di Downloads tidak boleh diubah. Catat SHA256 sumber dan pemetaan aset optimasi dalam bukti implementasi.

Empat JSON `example-*` dan seluruh aset historis tetap disimpan dengan `draft: true`. Validator tetap memeriksa fixture draft, salinan bilingual, media lokal dan placeholder dummy; tidak ada kewajiban menerbitkan empat dummy atau batas permanen tiga rekaman nyata. Setiap halaman berisi maksimal tiga kompetisi. Saat ini status `Halaman 1 dari 1` / `Page 1 of 1` serta kedua tombol halaman tetap terlihat dan disabled secara native, termasuk tanpa JavaScript. Tambahan rekaman sah dapat membentuk halaman berikutnya. Klik deck, tombol foto, keyboard ArrowLeft/ArrowRight, animasi shuffle, dan reduced motion mengikuti perilaku yang sudah ada; tanpa JavaScript foto pertama dan seluruh salinan tetap terbaca. Pertahankan kepemilikan Fade pada media dan salinan, serta jangan mengubah About, galeri pengalaman, atau viewer sertifikat untuk mengedit kompetisi.

## Media dan CV

Aset publik berada di public/assets/ dan dipanggil melalui /assets/.... Gunakan direktori yang sesuai:
- assets/profile/ untuk foto profil nyata.
- assets/projects/ untuk foto proyek yang benar-benar terdokumentasi.
- assets/skills/ untuk foto pendukung keahlian yang benar.
- assets/experience/ untuk foto kegiatan yang benar.
- assets/certificates/ untuk PDF sertifikat asli, gambar halaman utuh, dan pratinjau kartu yang bersumber dari PDF tersebut.
- assets/placeholders/ untuk ilustrasi sementara yang bukan bukti.

Field media memiliki src, width, height, dan kind (photo atau placeholder). Media keahlian dapat menggunakan copy.imageAlt ID/EN. Pengalaman menggunakan copy.imageAlt; sertifikat menggunakan media.alt dengan alt ID/EN. Pastikan file gambar sudah ada di public sebelum validasi.

Sertifikat impor menggunakan `document: /assets/certificates/{slug}.pdf`, `media` untuk pratinjau landscape, dan `pages` berisi satu atau lebih objek media `kind: photo` dalam urutan halaman PDF. Setiap halaman menyimpan dimensi intrinsik dan alt ID/EN dengan nomor halaman. Salin PDF tanpa mengubah byte; catat SHA256 sumber dan salinan. Render seluruh halaman bermakna, termasuk sisi belakang, sebagai gambar utuh yang terbaca. Pratinjau kartu boleh memuat spread halaman portrait tegak dengan ruang tambahan; jangan memotong isi atau memutar teks ke samping. Popup mempertahankan orientasi dan isi halaman asli. Nama aset stabil: `{slug}.pdf`, `{slug}-page-1.webp` sampai halaman terakhir, dan `{slug}-preview.webp`. Dukungan media tunggal lama tetap tersedia; jangan mengisi `pages` dengan placeholder atau jalur duplikat. Validator memeriksa keberadaan PDF/gambar lokal, dimensi, alt bilingual, dan data halaman.

Inventaris impor 18 November 2026 ada di `docs/CERTIFICATE-INVENTORY.md`. Urutan pertama BNSP, kedua ASTON, ketiga PPSDM KEBTKE; sisanya tahun terbaru terlebih dahulu menurut inventaris. Jangan mengubah tanggal kegiatan menjadi `issuedAt`. BNSP memiliki konflik hari tercetak sehingga tanggal terbit persis tidak diisi; Astra Honda hanya menyebut tahun 2026 dan tidak menyatakan badan hukum penerbit secara pasti, sehingga tanggal terbit dan issuer dihilangkan. `sourcePage` lama merujuk provenance CV terdahulu, bukan indeks `pages` PDF baru. Jangan membuat tanggal, issuer, URL verifikasi, atau klaim penghargaan dari nama file.

CV canonical saat ini adalah `public/assets/documents/cv-muhammad-fajar-sodik-2026-11-en.pdf`, salinan byte-identik PDF asli berbahasa Inggris, dua halaman. `profile.cv`, `cvByLocale.id`, dan `cvByLocale.en` menunjuk file yang sama untuk kompatibilitas; `cvLanguage: en` menyatakan bahasa dokumennya. Dialog langsung menampilkan PDF dan tidak menawarkan pilihan terjemahan yang tidak tersedia. Ringkasan web ID/EN adalah salinan situs terlokalisasi, bukan transkrip atau terjemahan PDF resmi. Tautan preview, buka, unduh, dan no-JavaScript harus tetap menuju file canonical yang sama. Pertahankan kedua PDF lama sebagai aset historis. GPA terkini adalah 3,74 / 4,00 (ID) atau 3.74 / 4.00 (EN), mengikuti CV baru.

### Penyegaran profil November 2026

Fakta dan batas klaim terkini ada di `docs/PROFILE-REFRESH-INVENTORY.md`. Enam pengalaman terbit adalah ASTON OJT, KSM Mekatronika, KSM IOT 2025, Webinar Nasional Hari Listrik 2025, Synergy Fest 2025, dan tim riset intelligent control system (Oktober 2026–sekarang). Empat pengalaman lain dipertahankan sebagai draft. `copy.details` boleh kosong; jangan menampilkan disclosure Activities jika tidak ada detail. Jangan mengarang tugas atau jabatan riset. `mediaFit: contain` dan `mediaBackground: white` menjaga logo riset utuh di atas kanvas putih pada kedua tema. ASTON sekarang memakai foto tiga orang di depan cermin yang diberikan pengguna, dengan alt bilingual yang menjelaskan adegannya; pratinjau sertifikat lama tetap disimpan sebagai aset historis. Foto memakai cover dengan focal position vertikal 25% agar ketiga kepala tetap terlihat. Lima PNG sumber tetap utuh di Downloads; aset publik yang dioptimalkan memiliki manifest hash tersendiri.

Lima proyek engineering terbit mengikuti repositori publik saat audit: PLC-Multi-Elevator, AquaSync, Fuzzy Fire Suppression, LoRaSentinel, dan Smart Trash Bin. Kafe POS tetap menjadi draft beserta asetnya. Simulasi PLC mengendalikan satu elevator tiga lantai; jangan menyebut instalasi fisik, beberapa elevator, atau layanan permintaan bersamaan yang sudah teruji. Tautan sumber dipatok pada commit yang diaudit. PJU dalam CV dapat mendukung skill, tetapi tidak memiliki tautan repositori publik yang direkayasa. Skill dan chip harus didukung CV atau kode proyek: Altium menggantikan klaim PCB Proteus lama, Python/C++ dan dasar machine learning memakai cakupan belajar/prototipe yang sesuai. Tujuh rekaman software historis tetap dipertahankan; keberadaannya tidak menyatakan verifikasi baru atau tingkat kemahiran.

### Empat grup keahlian dan gambar kategori

Revisi terakhir pengguna mempertahankan empat grup terbit: `electrical-control`, `embedded-electronics`, `programming-data`, dan `automation-instrumentation`. Sepuluh skill canonical terbit dipetakan masing-masing tepat sekali. PLC dipindahkan ke Automation bersama chip `PLC · LAD`; ringkasannya menyebut simulasi satu elevator tiga lantai dengan Siemens S7-1200 virtual, TIA Portal V21, S7-PLCSIM, dan Factory I/O. Nama kategori Instrumentasi bukan klaim commissioning, kalibrasi, HMI/SCADA, atau pengalaman instrumentasi industri. `media-documentation` dan `editing` tetap disimpan dengan `draft: true`, sementara fakta kepanitiaan di CV/pengalaman tidak diubah.

Field `media` opsional pada grup memiliki `src`, dimensi intrinsik, `kind`, dan `alt` ID/EN. Jika tersedia, gambar grup menggantikan fallback media skill perwakilan. Gambar pengguna berada di `public/assets/skills/group-*.webp`: PCB hijau untuk kelistrikan, PCB berwarna untuk embedded, kode untuk pemrograman, dan lengan robot untuk otomasi. Alt harus menjelaskan gambar sebagai ilustrasi kategori, bukan bukti proyek atau mesin buatan pemilik portfolio. Template mempertahankan background dekoratif yang ada dan menyajikan label gambar aksesibel yang dilokalkan. Simpan PNG asli serta manifest hash/dimensi; optimasi tidak mengubah sumber atau menambahkan suntingan AI.

### Portrait Lanyard About (V6)

Wrapper Astro `AboutLanyard.jsx` memilih ukuran dan panjang strap awal per breakpoint. Kartu diam harus tetap berada di dalam About: pengukuran produksi saat ini mencakup desktop 1440×1000 (About y=73–863; kartu y≈98–626), mobile 390×844 (About y=69–1101; kartu y≈214–407), serta 320×640. `.hero-portrait__stage` adalah lapisan absolut tanpa tinggi layout; ia sengaja memanjang melewati batas About ke awal Projects agar pengguna dapat menarik kartu ke bawah. Jangan menambahkan `overflow:hidden`, batas drag, atau klip vertikal pada stage/hit-area; pointer capture mempertahankan drag melewati batas bagian. Perubahan posisi istirahat dilakukan melalui target vertikal/strap awal di wrapper, tidak dengan membatasi perjalanan drag. Tetap periksa overflow horizontal pada 320–1920px.

Konfigurasi visual badge berada di `src/data/lanyard.ts`. `frontImage`, `backImage`, dan `strapImage` menunjuk aset lokal di `public/assets/`, lalu template melewatkan jalurnya melalui `sitePath`. Bagian depan memakai foto profil yang sama; jangan mengganti atau mengoptimalkan ulang byte foto tanpa pembaruan konten yang disengaja. Bagian belakang memakai `public/assets/lanyard/card-back.svg` dengan nama dan deskripsi mahasiswa yang telah diverifikasi; strap memakai `public/assets/lanyard/strap-weave.svg`. Jika mengganti aset, simpan file terlebih dahulu, gunakan hanya fakta profil yang sudah ada, dan pertahankan `<img>` portrait serta alt ID/EN sebagai fallback untuk reduced motion, kegagalan WebGL, kegagalan pemuatan gambar, dan JavaScript yang tidak berjalan. Atur tampilan, ukuran, dan interaksi lain di `lanyardConfig`; jangan menambahkan jalur aset jarak jauh atau membuat asset path yang belum tersedia.

## Perilaku dan pertumbuhan V5

- **Proyek:** seluruh rekaman proyek terbit dan kategori berasal dari koleksi serta registry. Rail all-projects bergerak kontinu sekitar 88 CSS px/detik; salinan visual untuk seamless wrap bersifat dekoratif dan tidak menambah jumlah atau tab stop. Pause yang dipilih pengguna tetap berlaku ketika filter atau bahasa berubah. Pergerakan berhenti saat dokumen tersembunyi, bagian jauh dari layar, kartu sedang diseret, dialog proyek terbuka, atau keyboard sedang berada pada kartu. Fokus pada toolbar tidak menghentikan rail. Tidak ada jeda otomatis ketika pointer hanya berada di atas rail. Preferensi reduced motion mematikan autoplay. Gunakan filter dan fakta kategori dari data, bukan duplikasi kartu.
- **Keahlian:** sepuluh rekaman canonical di `src/content/skills/` tetap menjadi sumber fakta dan CV. Empat grup tampilan berasal dari `src/content/skill-groups/`; masing-masing merujuk `skillIds` dan memberi chip bilingual dengan `skillIds` pendukung. Petakan setiap skill terbit tepat satu kali. Tambah, pindah, atau hapus kemampuan dengan memperbarui rekaman dan grup terkait, bukan dengan cabang khusus di template. Validator menolak ID tak dikenal, pengulangan, dan skill terbit yang belum dipetakan. Grup tertutup berpusat di desktop; pointer exit menutup semua grup. Keyboard dan sentuhan membuka grup dengan cara yang setara. Di layar sempit, accordion menjadi vertikal. Tab Perangkat Lunak tetap berasal dari tujuh rekaman software dan terpisah dari skill.
- **Pendidikan:** `logo` bersifat opsional dan hanya dipakai untuk logo institusi yang benar-benar tersedia. Bentuk datanya adalah `logo: { src: /assets/education/nama.png, width: 520, height: 520 }`; `src` lokal dan dimensi merupakan ukuran intrinsik. Nama institusi tetap menjadi teks utama, sementara logo dekoratif memakai alt kosong. Tanpa aset, biarkan field tidak ada. Pertahankan ringkasan bilingual yang tidak mengulang nama institusi atau program; biarkan `summary` tidak ada bila isinya hanya mengulang fakta tersebut.
- **Pengalaman:** semua record dan bullet detail tetap berasal dari koleksi. Galeri adalah coverflow manual dengan navigasi melalui kartu samping, swipe/drag, dan tombol panah keyboard pada panggung. Tidak ada autoplay, kontrol navigasi bawah, atau hitungan posisi yang terlihat. Caption aktif memuat organisasi, jabatan, periode, ringkasan, dan disclosure Activities jika detail tersedia.
- **Sertifikat:** 14 rekaman asli tampil dalam pagination 6+6+2, dengan maksimal enam item per halaman pada semua ukuran layar. Kartu mempertahankan judul, Glare, dan Fade seluruh unit. Dialog menampilkan halaman utuh dengan `contain`, tombol sebelumnya/berikutnya untuk dokumen multipage, status `Halaman x dari y` / `Page x of y`, serta unduhan PDF asli. ArrowLeft/ArrowRight dan Home/End menavigasi halaman dokumen; Escape, penutupan, fokus, dan penguncian scroll mengikuti modal native yang sudah ada. Pergantian bahasa memperbarui label, alt, dan status tanpa mengubah halaman aktif. Navigasi halaman dokumen disembunyikan pada satu halaman. Media tunggal lama masih memakai unduhan gambar. Kedua record demonstrasi tetap disimpan dengan `draft: true`; berkas historis tidak dihapus. Jika sample lama diaktifkan, label aksesibel dan judul dialog tetap generik `Pratinjau gambar` / `Image preview` tanpa klaim penerbit atau tanggal. Tanpa JavaScript, seluruh kartu tetap dapat dijangkau melalui scroll native dan tautan kartu membuka PDF asli. Pagination kartu tidak berputar di ujung. Desktop memakai tiga kolom, tablet dua, dan viewport terkecil satu; tinggi judul tetap alami.
- **Email:** hanya tombol berisi alamat email yang menyalin alamat. Saat clipboard mengonfirmasi keberhasilan, teks tombol berubah sementara menjadi `Email disalin` / `Email copied` selama 2200 ms lalu kembali ke alamat tetap. Status live untuk pembaca layar tersembunyi secara visual; tidak ada pesan keberhasilan kedua. Jika gagal, alamat tetap terlihat dan status memberi arahan kegagalan lokal.
- **Layout:** isi tetap mengalir pada viewport pendek, layar sempit, dan zoom. Education mengisi sedikitnya satu lapisan viewport desktop di bawah header sticky dengan tinggi konten alami; jangan menaikkan ukuran font untuk mengisi ruang. Tampilan sertifikat mempertahankan enam item per halaman lintas ukuran layar. Divider antara sertifikasi dan kontak memakai lebar shell yang sama dan warna garis tema. Gradient bergerak halus mengikuti kemajuan scroll, tetap dominan putih pada tema terang, hilang pada tema gelap, dan menjadi statis serta terbaca saat reduced motion.

Validasi pertumbuhan sertifikat dengan fixture lokal sementara berukuran 6, 7, 12, dan 13 record. Jangan memasukkan fixture tersebut ke koleksi publik. Fungsi pagination harus mempertahankan urutan tanpa record ganda atau placeholder palsu, membuat halaman akhir parsial, dan mengembalikan indeks halaman ke rentang valid setelah koleksi berubah.

## Terjemahan antarmuka

Salinan rekaman ada di copy.id dan copy.en. Label tombol, dialog, status, pesan toast, navigasi, dan teks aksesibilitas berada di src/lib/i18n.ts. Saat menambah interaksi, tambahkan kedua terjemahan di sana; simpan message key pada elemen yang perlu diperbarui saat bahasa berubah. Terjemahan harus alami dan setara, tidak perlu mengikuti susunan kata secara literal.

## Menjalankan pemeriksaan

Jalankan perintah berikut saat mengubah data atau perilaku:

    npm run validate-content
    npm run check
    npm test
    npm run build
    npm run preview

Validator memeriksa registry kategori, pemetaan empat grup ke semua skill canonical terbit, salinan bilingual, referensi proyek terbit, tanggal, path/dimensi media, URL, kontak, CV, sampel tanpa klaim kredensial, dan bahasa provenance yang tidak boleh tampil ke publik. Tes regresi mengunci fakta awal sebagai subset sehingga tambahan yang sah tetap dimungkinkan. Preview perlu ditinjau pada layar lebar dan telepon, dalam bahasa ID/EN serta tema terang/gelap.
