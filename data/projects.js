/**
 * ============================================================================
 * DATA UTAMA PORTOFOLIO · gillz.dev (Agil Prayoga)
 * ============================================================================
 * File ini adalah satu-satunya tempat yang perlu kamu edit untuk:
 * 1. Menambah atau memperbarui proyek selesai (completedProjects)
 * 2. Mengupdate progres Public Roadmap (roadmapProjects): cukup ubah
 *    `done: false` menjadi `done: true` pada checklist, progress bar & persen
 *    akan terhitung otomatis!
 * 3. Memindahkan proyek roadmap ke completedProjects saat sudah rilis.
 * 4. Memperbarui link kontak / ekosistem digital.
 * ============================================================================
 */

export const SITE_META = {
  brand: "giilzdev.cv",
  name: "Agil Prayoga",
  role: "Information Systems Student · System Analyst · Software & Web Developer",
  location: "Palembang, Indonesia",
  statusText: "Mahasiswa Sistem Informasi · Terbuka untuk Proyek & Kolaborasi",
  year: "2026",
  email: "agilprayoga02@gmail.com",
  phoneDisplay: "+62 856-0924-3912",
  whatsapp: "https://wa.me/6285609243912",
  linkedin: "https://www.linkedin.com/in/agil-prayoga/",
  cvPath: "./assets/CV-Agil-Prayoga.pdf",
  cvPreviewPath: "./cv.html",
  cvReady: true, // Sudah aktif! File CV-Agil-Prayoga.pdf siap diunduh langsung.
};

/**
 * PROFIL ABOUT & PENDIDIKAN (Tampil di section About)
 */
export const ABOUT_PROFILE = {
  university: "Universitas Indo Global Mandiri Palembang",
  major: "S1 Sistem Informasi",
  semester: "Semester 5",
  period: "2024 - Sekarang",
  summaryId:
    "Saya mahasiswa S1 Sistem Informasi semester 5 (IPK 3.89) di Universitas Indo Global Mandiri Palembang sekaligus Wakil Ketua Himpunan (Wakahim 1) HIMSI UIGM 2026-2027. Fokus saya berada di irisan System Analysis (DFD, ERD, UML) dan Software/Web Engineering lintas stack (PHP/Laravel, JavaScript, Java, Python, MySQL, Linux VPS & integrasi API).",
  summaryEn:
    "I am a 5th-semester Information Systems undergraduate (GPA 3.89) at Universitas Indo Global Mandiri Palembang and Vice Chair (Wakahim 1) of HIMSI UIGM 2026-2027. My focus bridges System Analysis (DFD, ERD, UML) and multi-stack Software/Web Engineering (PHP/Laravel, JavaScript, Java, Python, MySQL, Linux VPS & API integrations).",
  highlights: [
    {
      labelId: "Pendidikan & IPK",
      labelEn: "Education & GPA",
      title: "Universitas Indo Global Mandiri Palembang",
      subId: "S1 Sistem Informasi · Semester 5 · IPK 3.89 / 4.00",
      subEn: "B.S. in Information Systems · Semester 5 · GPA 3.89 / 4.00",
    },
    {
      labelId: "Fokus Keahlian",
      labelEn: "Core Focus",
      title: "System Analysis & Multi-Stack Engineering",
      subId: "DFD, ERD, UML, PHP/Laravel, JS, Java, Python, MySQL, Linux VPS & API",
      subEn: "DFD, ERD, UML, PHP/Laravel, JS, Java, Python, MySQL, Linux VPS & APIs",
    },
    {
      labelId: "Organisasi & Kepemimpinan",
      labelEn: "Leadership",
      title: "Wakahim 1 HIMSI UIGM (2026-2027)",
      subId: "Menggerakkan program kerja himpunan; sebelumnya BPI 2025/2026 & Divisi Medkom",
      subEn: "Leading student association initiatives; previously BPI 2025/2026 & Medkom",
    },
  ],
  certifications: [
    {
      title: "ElevAIte: Dasar-dasar Keamanan AI",
      issuer: "Digital Talent Scholarship",
      date: "Mei 2025",
      credentialId: "2299752990-11636",
    },
    {
      title: "Etika dan Budaya Digital: Ethical Hacker For Dummies",
      issuer: "Digital Talent Scholarship",
      date: "Mei 2025",
      credentialId: "22910030850-692",
    },
    {
      title: "Teknologi Informasi Cloud Computing",
      issuer: "Digital Talent Scholarship",
      date: "Mei 2025",
      credentialId: "2299864850-6946",
    },
  ],
};

/**
 * LIVING "CURRENT FOCUS" STRIP (Tampil di bawah Hero)
 * Edit kapan saja sesuai aktivitas & fokus bulan ini.
 */
export const CURRENT_FOCUS = [
  { label: "NEWLY SHIPPED", value: "SiBimbingan · Laravel 11 + API", accent: "live" },
  { label: "FOCUS", value: "Backend Laravel, REST API & MySQL" },
  { label: "LIVE SHIPPED", value: "DN360, SolvaPOS & SiBimbingan" },
  { label: "BASE", value: "Palembang, ID · Open for Internship" },
];

/**
 * EXPERIENCE & JOURNEY TIMELINE (Scroll-Progress Vertical Story)
 */
export const JOURNEY_TIMELINE = [
  {
    id: "uigm-2024",
    step: "01",
    period: "2024 - Sekarang",
    tag: "AKADEMIK",
    tagEn: "ACADEMIC",
    title: "S1 Sistem Informasi · UIGM Palembang",
    titleEn: "B.S. Information Systems · UIGM Palembang",
    summary:
      "Menjaga IPK 3.89 / 4.00 (IPS Smt 4: 3.87) dengan fokus pada pemodelan sistem (DFD, ERD, UML), Database Programming, Optimasi Basis Data, dan Rekayasa Perangkat Lunak.",
    summaryEn:
      "Maintaining a 3.89 / 4.00 GPA focusing on system modeling (DFD, ERD, UML), Database Programming, Database Optimization, and Software Engineering.",
  },
  {
    id: "cert-org-2025",
    step: "02",
    period: "2025",
    tag: "ORGANISASI & PELATIHAN",
    tagEn: "ORG & TRAINING",
    title: "BPI & Medkom HIMSI · DTS Komdigi, Dicoding & GCP",
    titleEn: "HIMSI BPI & Medkom · DTS Komdigi, Dicoding & GCP",
    summary:
      "Aktif di divisi Medkom dan BPI HIMSI UIGM 2025/2026 sambil menuntaskan 3 sertifikasi Digital Talent Scholarship (Cloud, Keamanan AI, Ethical Hacker), Dicoding, IDCamp, dan Google Cloud Arcade Fasilitator.",
    summaryEn:
      "Served in HIMSI UIGM Medkom & BPI 2025/2026 while completing 3 Digital Talent Scholarship certifications, Dicoding, IDCamp, and Google Cloud Arcade Facilitator.",
  },
  {
    id: "shipped-2025-2026",
    step: "03",
    period: "2025 - 2026",
    tag: "SHIPPED SYSTEMS",
    tagEn: "SHIPPED SYSTEMS",
    title: "DN360 Palembang, SolvaPOS & Otomasi VPS 24/7",
    titleEn: "DN360 Palembang, SolvaPOS & 24/7 VPS Automation",
    summary:
      "Merilis sistem rental kamera DN360 (9 entitas InnoDB, anti-double-booking), aplikasi kasir SolvaPOS (Web, PWA, Windows .exe), aplikasi Dinas Kehutanan (Java + MySQL), serta Bot Telegram VPS & WhatsApp API untuk JustPickup.",
    summaryEn:
      "Shipped DN360 camera rental system (9 InnoDB entities, row-locking), SolvaPOS (Web, PWA, Windows .exe), Forestry Office desktop app (Java + MySQL), plus 24/7 Telegram VPS bots & WhatsApp API for JustPickup.",
  },
  {
    id: "wakahim-2026",
    step: "04",
    period: "2026 - 2027",
    tag: "KEPEMIMPINAN & NEXT",
    tagEn: "LEADERSHIP & NEXT",
    title: "Wakahim 1 HIMSI UIGM & Ekspansi Backend Laravel",
    titleEn: "Vice Chair (Wakahim 1) HIMSI UIGM & Laravel Backend",
    summary:
      "Mengemban amanah Wakil Ketua Himpunan (Wakahim 1) HIMSI UIGM 2026-2027 sambil membangun sistem akademik SiBimbingan berbasis Laravel & REST API untuk persiapan Kerja Praktik / Magang Software Engineering.",
    summaryEn:
      "Serving as Vice Chair (Wakahim 1) of HIMSI UIGM 2026-2027 while building the SiBimbingan academic platform with Laravel & REST API for Software Engineering internships.",
  },
];

/**
 * INTERACTIVE SYSTEM PIPELINE (01 -> 04)
 * Menggantikan layout statis; setiap klik tahap menyorot toolkit terkait
 * dan menampilkan artefak sistem di panel inspector.
 */
export const PIPELINE_STEPS = [
  {
    id: "discovery",
    step: "01",
    label: "Discovery",
    title: "Discovery & Problem Framing",
    shortDesc: "Menggali proses operasional nyata, aktor terlibat, dan titik masalah sebelum menyentuh kode.",
    artifactFile: "01_problem_framing.spec",
    summary:
      "Setiap proyek dimulai dari wawancara atau observasi alur kerja manual di lapangan, memisahkan gejala permukaan dari akar masalah agar fitur yang dibangun benar-benar terpakai.",
    outputs: [
      "Identifikasi aktor (Pelanggan, Admin, Pemilik) & batasan operasional",
      "Daftar kebutuhan fungsional & aturan bisnis kritis (mis. anti-double-booking)",
      "Prioritas MVP agar versi pertama cepat rilis dan mudah diuji",
    ],
    visualType: "discovery",
    tools: ["Requirement Modeling", "DFD", "UML"],
  },
  {
    id: "modeling",
    step: "02",
    label: "System Modeling",
    title: "Pemodelan Sistem (DFD · ERD · UML)",
    shortDesc: "Menerjemahkan aturan bisnis menjadi alur data dan skema relasi database yang presisi.",
    artifactFile: "02_architecture_erd.sql",
    summary:
      "Pola pikir System Analyst memastikan struktur tabel ternormalisasi dengan baik, relasi Primary/Foreign Key rapi, dan tidak ada edge-case alur data yang terlewat saat proyek mulai membesar.",
    outputs: [
      "DFD Level 0–1 untuk memetakan arus input, proses, dan data store",
      "ERD & normalisasi tabel MySQL lengkap dengan indeks & kunci relasi",
      "Use Case & Activity Diagram sebagai kontrak jelas sebelum coding",
    ],
    visualType: "modeling",
    tools: ["DFD", "ERD", "UML", "Database Design", "MySQL"],
  },
  {
    id: "engineering",
    step: "03",
    label: "UI & Engineering",
    title: "Desain UI & Web Engineering",
    shortDesc: "Merancang antarmuka bersih di Figma lalu membangun web PHP, MySQL & JS yang ringan di HP.",
    artifactFile: "03_build_stack.php",
    summary:
      "Mengubah blueprint sistem menjadi aplikasi web yang cepat dimuat di jaringan seluler, dengan validasi sisi server yang aman dan tampilan intuitif bagi pengguna non-teknis.",
    outputs: [
      "Wireframe & komponen mobile-first di Figma dengan hierarki baca jelas",
      "Implementasi backend PHP + MySQL dengan validasi jadwal & transaksi",
      "Interaktivitas ringan berbasis HTML5, CSS3 & Vanilla JavaScript",
    ],
    visualType: "engineering",
    tools: ["Figma", "UI/UX Design", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "ship",
    step: "04",
    label: "Ship & Iterate",
    title: "Testing, Deploy & Dokumentasi",
    shortDesc: "Menguji skenario nyata di HP/PC, rilis ke produksi, dan mendokumentasikan progres secara terbuka.",
    artifactFile: "04_release_log.md",
    summary:
      "Proyek belum selesai saat kode jalan di localhost, tetapi saat sudah diuji di perangkat nyata, bisa dipakai pelanggan, dan rapi terdokumentasi di GitHub maupun showcase visual.",
    outputs: [
      "Pengujian alur end-to-end di layar mobile & desktop + pengecekan performa",
      "Versi terkelola rapi dengan Git & dokumentasi teknis di GitHub",
      "Publikasi live & rangkuman visual proyek di giilzdev.cv dan @solvatechno",
    ],
    visualType: "ship",
    tools: ["Git", "GitHub", "VS Code", "HTML5", "JavaScript"],
  },
];

export const ECOSYSTEM_LINKS = [
  {
    id: "email",
    label: "Email",
    handle: "agilprayoga02@gmail.com",
    copyValue: "agilprayoga02@gmail.com",
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=agilprayoga02@gmail.com&su=Halo%20Agil%20-%20Diskusi%20Proyek",
    badge: "DIRECT CONTACT",
    description:
      "Kanal utama untuk diskusi proyek web, analisis sistem, kolaborasi UMKM, maupun peluang magang IT.",
    descriptionEn:
      "Primary channel for web project inquiries, system analysis work, SME collaborations, or IT internship opportunities.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+62 856-0924-3912",
    copyValue: "085609243912",
    url: "https://wa.me/6285609243912?text=Halo%20Agil%2C%20saya%20melihat%20portofolio%20giilzdev.cv",
    badge: "FAST RESPONSE",
    description:
      "Kontak cepat untuk koordinasi magang/KP, diskusi proyek web, atau kolaborasi teknis.",
    descriptionEn:
      "Direct WhatsApp line for internship inquiries, project discussions, or technical collaboration.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/agil-prayoga",
    copyValue: "https://www.linkedin.com/in/agil-prayoga/",
    url: "https://www.linkedin.com/in/agil-prayoga/",
    badge: "PROFESSIONAL",
    description:
      "Profil profesional, latar belakang pendidikan Sistem Informasi, dan koneksi karier.",
    descriptionEn:
      "Professional profile, Information Systems academic background, and career networking.",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/AgilPrayoga04",
    copyValue: "https://github.com/AgilPrayoga04",
    url: "https://github.com/AgilPrayoga04",
    badge: "CODE & DOCS",
    description:
      "Gudang source code lengkap, dokumentasi teknis, dan arsitektur diagram sistem (DFD, ERD, UML).",
    descriptionEn:
      "Full source code repositories, technical documentation, and system architecture diagrams (DFD, ERD, UML).",
  },
  {
    id: "solvatechno",
    label: "SolvaTechno",
    handle: "@solvatechno",
    copyValue: "https://instagram.com/solvatechno",
    url: "https://instagram.com/solvatechno",
    badge: "PROJECT SHOWCASE",
    description:
      "\"Projects & Experiments. Learning one project at a time.\" Showcase visual ringkas, progres belajar, dan eksperimen UI.",
    descriptionEn:
      "\"Projects & Experiments. Learning one project at a time.\" Visual highlights, learning logs, and UI experiments.",
  },
  {
    id: "instagram",
    label: "Instagram Personal",
    handle: "@agiil.04",
    copyValue: "https://instagram.com/agiil.04",
    url: "https://instagram.com/agiil.04",
    badge: "PERSONAL & DM",
    description:
      "Kanal personal untuk berdiskusi santai, bertukar ide, atau menghubungi langsung lewat DM.",
    descriptionEn:
      "Personal channel for casual tech discussions, sharing ideas, or reaching out via direct message.",
  },
  {
    id: "dn360",
    label: "DN360 Palembang",
    handle: "dn360palembang.site.je",
    copyValue: "https://dn360palembang.site.je",
    url: "https://dn360palembang.site.je",
    badge: "LIVE WEB",
    description:
      "Aplikasi web produksi aktif untuk layanan rental kamera aksi 360° Insta360 di Palembang.",
    descriptionEn:
      "Live production web platform for 360° Insta360 action camera rentals in Palembang.",
  },
];

export const TOOLKIT_GROUPS = [
  {
    category: "System Analysis",
    items: ["DFD", "ERD", "UML", "Database Design", "Requirement Modeling"],
  },
  {
    category: "Languages & Backend",
    items: ["PHP / Laravel", "JavaScript", "Java", "Python", "MySQL", "HTML5", "CSS3"],
  },
  {
    category: "Infra, API & Tools",
    items: ["Linux VPS", "REST / Bot API", "Git", "GitHub", "Figma", "VS Code"],
  },
];

/**
 * PROYEK SELESAI (Prioritas paling atas)
 * Semua proyek yang sudah aktif/live sebagai bukti eksekusi nyata.
 */
export const COMPLETED_PROJECTS = [
  {
    id: "dn360-palembang",
    slug: "dn360-palembang.md",
    type: "completed",
    title: "DN360 Palembang",
    subtitle: "Platform Rental Kamera Aksi 360° & Sistem Booking Real-Time",
    year: "2026",
    status: "Live Production",
    sticker: "LIVE · PALEMBANG",
    accent: "orange",
    summary:
      "Sistem informasi rental kamera Insta360 X5 & X3 di Palembang untuk 3 aktor (Pelanggan, Admin, Pemilik) berbasis PHP Native + MySQL InnoDB (9 entitas), anti-double-booking (SELECT FOR UPDATE), pembayaran QRIS/COD, dan laporan ACC + cetak PDF.",
    techStack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "System Analysis"],
    highlights: [
      "Dirancang berbasis DFD Level 0 & 9 entitas MySQL InnoDB untuk 3 aktor (Pelanggan, Admin, Pemilik)",
      "Anti-double-booking real-time dengan row-level locking (SELECT ... FOR UPDATE) & wizard 5 langkah tanpa akun",
      "Keamanan RBAC, proteksi CSRF, PDO prepared statements, verifikasi QRIS/COD, serta laporan ACC & cetak PDF",
      "Pelacakan status sewa, denda keterlambatan, dan pengajuan pengembalian via kode unik (DN360-YYMMDD-XXXX)",
      "UI Dark Bento responsif mobile-first terintegrasi WhatsApp Admin & Google Maps",
    ],
    links: {
      live: "https://dn360palembang.site.je",
      github: "https://github.com/AgilPrayoga04/dn360-rpl",
    },
    screenshots: [
      {
        label: "Katalog Utama",
        urlPath: "dn360palembang.site.je/",
        src: "./assets/projects/dn360-home.png",
        alt: "Antarmuka asli katalog Insta360 X5 dan X3 pada web DN360 Palembang",
      },
      {
        label: "5-Step Booking",
        urlPath: "dn360palembang.site.je/booking.php",
        src: "./assets/projects/dn360-booking.png",
        alt: "Antarmuka asli wizard booking 5 langkah pada web DN360 Palembang",
      },
    ],
    markdown: {
      overview:
        "DN360.PALEMBANG adalah layanan penyewaan kamera aksi 360° (Insta360 X5 & X3) beserta aksesoris lengkap di Palembang. Website ini dibangun agar penyewa (mulai dari motovlogger, traveler, hingga kreator lokal) dapat mengecek katalog, menghitung jadwal sewa 12/24 jam, dan melakukan reservasi langsung dari HP secara cepat.",
      problem:
        "Pencatatan sewa manual lewat chat rentan menyebabkan bentrok jadwal (double booking), informasi harga & kelengkapan aksesoris tidak konsisten, serta menyulitkan admin melacak status pengembalian unit dan keterlambatan.",
      solution:
        "Merancang alur proses dan skema relasi database (unit, paket sewa, jadwal, transaksi, dan status pengembalian) terlebih dahulu, lalu membangun web multipage PHP + MySQL yang ringan di jaringan seluler dengan antarmuka dark-mode yang langsung fokus pada konversi booking.",
      role: "System Analyst & Full-Stack Web Developer",
    },
    checklist: [
      { label: "Analisis alur bisnis rental & rumusan aturan anti-double-booking", done: true },
      { label: "Perancangan ERD database unit, booking, jadwal, dan admin", done: true },
      { label: "Desain antarmuka mobile-first (Katalog, Wizard 5 Langkah, Cek Status)", done: true },
      { label: "Implementasi backend PHP & MySQL + integrasi WhatsApp & Google Maps", done: true },
      { label: "Testing alur booking, portal admin, dan deploy produksi aktif", done: true },
    ],
  },
  {
    id: "solvapos-umkm",
    slug: "solvapos-umkm.md",
    type: "completed",
    title: "SolvaPOS: Kasir & Inventori UMKM",
    subtitle: "Aplikasi Kasir Web, PWA & Desktop Windows (.exe) untuk Kedai Lokal",
    year: "2026",
    status: "Live Demo · Desktop .exe",
    sticker: "LIVE DEMO · POS",
    accent: "amber",
    summary:
      "Aplikasi kasir dan inventori berbasis PHP Native + MySQL InnoDB (6 tabel) dengan RBAC Pemilik vs Kasir, transaksi atomik anti-minus (SELECT FOR UPDATE), struk thermal 58/80mm, laporan omzet + ekspor CSV, interactive demo online, serta aplikasi desktop Windows (.exe).",
    techStack: ["PHP", "MySQL", "JavaScript", "CSS3", "PWA", "Electron", "ERD / DFD"],
    highlights: [
      "Pemisahan hak akses RBAC: Dashboard Pemilik (Omzet, Laba Kotor, Tren 7 Hari, Kelola Staf) vs Layar Kasir & Riwayat Shift sendiri",
      "Pemotongan stok atomik dengan PDO Transaction + SELECT ... FOR UPDATE sekaligus pencatatan otomatis kartu mutasi stok",
      "Antarmuka daylight frosted glass responsif dengan split-pane scroll, onboarding tour 4 langkah, Dine In / Take Away, dan struk cetak",
      "Tersedia Interactive Demo online (GitHub Pages), Installable PWA, serta installer & portable Windows (.exe)",
    ],
    links: {
      live: "https://agilprayoga04.github.io/solvapos/demo.html",
      github: "https://github.com/AgilPrayoga04/solvapos",
    },
    screenshots: [
      {
        label: "Halaman Depan",
        urlPath: "agilprayoga04.github.io/solvapos/",
        src: "./assets/projects/solvapos-login.jpg",
        alt: "Halaman depan SolvaPOS dengan banner editorial kedai kopi, logo SolvaPOS, dan form login frosted glass",
      },
      {
        label: "Layar Kasir POS",
        urlPath: "agilprayoga04.github.io/solvapos/demo.html",
        src: "./assets/projects/solvapos-pos.png",
        alt: "Antarmuka kasir SolvaPOS dengan kartu menu bergambar, stepper kuantitas, dan panel pesanan",
      },
    ],
    markdown: {
      overview:
        "Banyak pelaku UMKM dan kedai kopi lokal masih mencatat penjualan secara manual sehingga kesulitan memantau sisa stok dan laba harian. SolvaPOS hadir sebagai aplikasi kasir ringan yang cepat dipahami pegawai baru dan siap dipakai di browser maupun sebagai aplikasi desktop Windows.",
      problem:
        "Selisih stok sering terjadi karena pencatatan penjualan tidak terhubung langsung dengan kartu stok, sementara pembuatan laporan harian memakan waktu di akhir jam operasional.",
      solution:
        "Memodelkan DFD arus kas & mutasi stok (6 tabel InnoDB), memisahkan peran Pemilik dan Kasir secara ketat di sisi server, membangun UI kasir cepat dengan foto menu asli, serta menyediakan Interactive Demo statis dan paket desktop Electron (.exe).",
      role: "System Analyst & Full-Stack Web Developer",
    },
    checklist: [
      { label: "Analisis kebutuhan UMKM & pemetaan alur transaksi (DFD Level 0–1)", done: true },
      { label: "Perancangan ERD relasi produk, kategori, transaksi, dan mutasi stok", done: true },
      { label: "Desain UI kasir frosted-glass responsif & onboarding tour interaktif", done: true },
      { label: "Implementasi backend PHP/MySQL RBAC, CRUD produk, & transaksi kasir atomik", done: true },
      { label: "Modul laporan omzet/CSV, Interactive Demo GitHub Pages, & build Windows .exe", done: true },
    ],
  },
  {
    id: "sibimbingan-akademik",
    slug: "sibimbingan-akademik.md",
    type: "completed",
    title: "SiBimbingan: Portal Skripsi & Logbook",
    subtitle: "Sistem Tracking Bimbingan Skripsi 3-Role + REST API v1 Berbasis Laravel 11",
    year: "2026",
    status: "Live Production · Laravel 11",
    sticker: "LIVE · LARAVEL 11",
    accent: "cyan",
    summary:
      "Portal akademik modernisasi bimbingan skripsi berbasis Laravel 11 dan 6 entitas relasional (3NF) dengan RBAC 3 aktor (Mahasiswa, Dosen Pembimbing, Admin Prodi), grafik progres 3-ring SVG, cetak Kartu Kendali A4 PDF, serta REST API Bearer Token & Playground interaktif.",
    techStack: ["Laravel", "PHP", "MySQL", "REST API", "UML", "ERD"],
    highlights: [
      "Arsitektur 6 entitas relasional (3NF) dengan kalkulasi persentase progres 7 tahap bab otomatis (Proposal sampai Sidang)",
      "RBAC 3 aktor penuh: Mahasiswa (ajukan bab, jadwal, logbook, cetak A4), Dosen (ACC/revisi berversi, paraf digital), dan Admin Prodi (monitoring & CRUD plotting)",
      "REST API /api/v1 dengan autentikasi Bearer Token (SHA-256), halaman Playground /api-docs interaktif, dan Postman collection siap uji",
    ],
    links: {
      live: "https://sibimbingan.giilzdev.cv",
      github: "https://github.com/AgilPrayoga04/sibimbingan",
    },
    screenshots: [
      {
        label: "Dashboard Mahasiswa",
        urlPath: "sibimbingan.giilzdev.cv/dashboard",
        src: "./assets/projects/sibimbingan-dashboard.png",
        alt: "Antarmuka dashboard Mahasiswa SiBimbingan dengan sidebar meluncur, kartu progres 43%, dan grafik cincin 3-ring SVG",
      },
      {
        label: "REST API Playground",
        urlPath: "sibimbingan.giilzdev.cv/api-docs",
        src: "./assets/projects/sibimbingan-api.png",
        alt: "Halaman REST API Playground /api-docs SiBimbingan dengan live JSON response console dan Bearer Token",
      },
    ],
    markdown: {
      overview:
        "SiBimbingan adalah studi kasus modernisasi sistem tracking bimbingan skripsi yang dirancang untuk menggantikan pencatatan manual dan alur SIAKAD tradisional yang terpecah menjadi satu dashboard terpadu yang responsif di desktop maupun HP.",
      problem:
        "Koordinasi jadwal bimbingan, arsip catatan revisi per bab, dan kartu kendali fisik sering tercecer di grup chat sehingga mahasiswa dan dosen kesulitan memantau progres secara kronologis.",
      solution:
        "Memodelkan 6 tabel relasional 3NF (users, theses, thesis_chapters, guidance_schedules, guidance_logs, revisions) di Laravel 11 dengan middleware RBAC 3 role, pratinjau naskah A4, cetak Kartu Kendali PDF, serta REST API /api/v1 ber-token Bearer.",
      role: "System Analyst & Full-Stack Laravel Developer",
    },
    checklist: [
      { label: "Identifikasi aktor, kebutuhan fungsional, & pemodelan ERD 6 entitas (3NF)", done: true },
      { label: "Setup Laravel 11, Migrations, Eloquent Models & Seeder 3 role (7 mahasiswa, 3 dosen)", done: true },
      { label: "Implementasi Dashboard Multi-Role responsif, sliding navigation & cetak Kartu Kendali A4", done: true },
      { label: "Pengembangan REST API /api/v1 (Bearer Token), Playground /api-docs & Postman collection", done: true },
      { label: "Pengujian E2E seluruh alur desktop & mobile + dokumentasi GitHub README", done: true },
    ],
  },
];

/**
 * FUTURE PROJECTS / PUBLIC ROADMAP ("Build in Public")
 * Status yang didukung: "Building" | "In Design" | "Blueprint"
 * Progress bar dihitung otomatis dari rasio checklist `done: true`.
 */
export const ROADMAP_PROJECTS = [
  {
    id: "justpickup-hub",
    slug: "justpickup-hub.md",
    type: "roadmap",
    title: "JustPickup Hub: Order & Notifikasi WA",
    subtitle: "Backend Manajemen Antrean Pesanan & Webhook WhatsApp Business API",
    year: "2027",
    status: "In Design",
    accent: "cyan",
    summary:
      "Pengembangan backend sistem pemesanan & antrean untuk usaha JustPickup dengan integrasi WhatsApp Business API otomatis (konfirmasi order, status siap ambil) dan dashboard rekap harian yang di-host di Linux VPS.",
    techStack: ["Laravel", "MySQL", "REST API", "Linux VPS", "WA API"],
    highlights: [
      "Antrean pesanan real-time dengan status otomatis (Diterima, Diproses, Siap Ambil, Selesai)",
      "Integrasi webhook WhatsApp Business API & Bot Telegram untuk notifikasi pelanggan dan admin",
      "Laporan penjualan harian & performa menu terlaris dengan ekspor CSV/PDF",
    ],
    links: {
      github: "https://github.com/AgilPrayoga04",
    },
    markdown: {
      overview:
        "JustPickup Hub berangkat dari kebutuhan operasional nyata usaha JustPickup agar pencatatan pesanan pelanggan tidak lagi bercampur di chat WhatsApp manual.",
      problem:
        "Saat jam ramai, admin kesulitan memperbarui status pesanan satu per satu lewat chat manual sehingga rawan keterlambatan konfirmasi ke pelanggan.",
      solution:
        "Merancang REST API Laravel + Queue Worker di Linux VPS yang otomatis mengirim pesan status pesanan via WhatsApp Business API setiap kali status di dashboard kasir berubah.",
      role: "Backend Engineer & System Architect",
    },
    checklist: [
      { label: "Pemetaan alur order JustPickup & skema database pesanan-antrean", done: true },
      { label: "Perancangan kontrak webhook WhatsApp Business API & status flow", done: true },
      { label: "Implementasi backend Laravel, queue notifikasi & panel kasir", done: false },
      { label: "Uji coba end-to-end dengan pelanggan nyata & deploy Linux VPS", done: false },
      { label: "Publikasi studi kasus & dokumentasi API di GitHub", done: false },
    ],
  },
  {
    id: "siaset-helpdesk-it",
    slug: "siaset-helpdesk-it.md",
    type: "roadmap",
    title: "SiAset & Helpdesk IT Enterprise",
    subtitle: "Manajemen Inventaris Perangkat QR Code & Ticketing Gangguan TI",
    year: "2027",
    status: "Blueprint",
    accent: "amber",
    summary:
      "Sistem informasi operasional divisi TI untuk instansi/perusahaan: pendataan aset komputer & jaringan berbasis QR Code, pelaporan tiket gangguan dengan SLA tracker, serta riwayat pemeliharaan berkala.",
    techStack: ["Laravel", "MySQL", "REST API", "ERD", "UML"],
    highlights: [
      "Inventarisasi perangkat TI (PC, router, printer) dengan label QR Code untuk audit cepat di lapangan",
      "Sistem ticketing gangguan multi-prioritas (Low, Medium, High, Critical) dengan tracking SLA teknisi",
      "Riwayat perbaikan per unit aset & laporan bulanan kesiapan infrastruktur TI",
    ],
    links: {
      github: "https://github.com/AgilPrayoga04",
    },
    markdown: {
      overview:
        "SiAset & Helpdesk IT dirancang untuk menjawab kebutuhan umum divisi IT di instansi pemerintahan, rumah sakit, dan perusahaan skala menengah yang masih mencatat laporan kerusakan perangkat lewat chat atau spreadsheet.",
      problem:
        "Riwayat kerusakan perangkat tidak terlacak per unit aset dan laporan gangguan user sering tidak jelas prioritas maupun status penanganannya.",
      solution:
        "Menyusun ERD relasi aset-tiket-teknisi-maintenance, alur eskalasi SLA, serta dashboard monitoring real-time berbasis Laravel + MySQL.",
      role: "System Analyst & Full-Stack Developer",
    },
    checklist: [
      { label: "Analisis proses bisnis helpdesk TI & pemodelan DFD / ERD aset-tiket", done: true },
      { label: "Perancangan alur SLA, role (User, Teknisi, IT Manager) & QR Code aset", done: false },
      { label: "Implementasi modul ticketing, log maintenance & notifikasi Telegram/WA", done: false },
      { label: "Dashboard analitik MTTR (Mean Time To Repair) & export laporan bulanan", done: false },
      { label: "Testing multi-role & publikasi demo live", done: false },
    ],
  },
  {
    id: "kampusspace-booking",
    slug: "kampusspace-booking.md",
    type: "roadmap",
    title: "KampusSpace: Peminjaman Ruang & Aset",
    subtitle: "Sistem Reservasi Lab, Kelas & Peralatan Kampus Anti-Bentrok",
    year: "2026",
    status: "Blueprint",
    accent: "zinc",
    summary:
      "Blueprint sistem peminjaman ruang rapat, laboratorium, dan inventaris organisasi kampus dengan kalender ketersediaan transparan serta alur persetujuan berjenjang.",
    techStack: ["DFD", "ERD", "UML", "PHP", "MySQL", "JavaScript"],
    highlights: [
      "Validasi otomatis jadwal bentrok per ruangan dan rentang jam pemakaian",
      "Alur pengajuan surat peminjaman & approval admin sarana-prasarana",
      "Riwayat peminjaman aset untuk audit kondisi barang pasca pemakaian",
    ],
    links: {
      github: "https://github.com/AgilPrayoga04",
    },
    markdown: {
      overview:
        "KampusSpace mengadaptasi pola penjadwalan anti-konflik yang sebelumnya berhasil diterapkan pada DN360 Palembang, diperluas untuk skenario multi-ruangan dan persetujuan berjenjang di lingkungan institusi pendidikan.",
      problem:
        "Peminjaman ruang kegiatan mahasiswa masih dilakukan lewat formulir kertas atau pengecekan manual yang sering menimbulkan jadwal ganda antar organisasi.",
      solution:
        "Merumuskan arsitektur sistem reservasi berbasis slot waktu dengan status approval transparan sehingga pemohon bisa mengecek jadwal kosong sebelum mengajukan permohonan.",
      role: "System Analyst",
    },
    checklist: [
      { label: "Studi kasus alur peminjaman ruangan & identifikasi bottleneck", done: true },
      { label: "Perancangan DFD, ERD penjadwalan multi-aset, & state persetujuan", done: false },
      { label: "Eksplorasi antarmuka kalender jadwal mobile-friendly di Figma", done: false },
      { label: "Pengembangan MVP web reservasi & panel approval", done: false },
      { label: "Evaluasi usability & publikasi studi kasus lengkap", done: false },
    ],
  },
];

export const COLLAB_SLOT = {
  id: "your-next-project",
  badge: "OPEN SLOT · COLLAB",
  title: "Your Next Project",
  subtitle: "Punya ide web, sistem untuk UMKM, atau butuh partner analisis sistem?",
  description:
    "Slot ini terbuka untuk kolaborasi proyek nyata bersama teman, organisasi, UMKM lokal, atau studi kasus konsep (Unsolicited Concept Case Study) yang menantang untuk dimodelkan dari nol hingga live.",
  ctaLabel: "Diskusikan Ide Proyek",
  tags: ["UMKM Web App", "System Modeling", "Landing Page", "Concept Study"],
};
