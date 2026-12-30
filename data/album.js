/**
 * ============================================================================
 * DATA ALBUM FOTO & VISUAL ARCHIVE · gillz.dev (Agil Prayoga)
 * ============================================================================
 * Cara menambahkan / mengganti foto asli kamu:
 * 1. Simpan file foto kamu (.jpg, .jpeg, .png, atau .webp) ke folder:
 *      assets/album/
 *    Contoh: assets/album/ngoding-malam.webp
 * 2. Ganti nilai `image` di bawah dengan path foto tersebut:
 *      image: "./assets/album/ngoding-malam.webp"
 * 3. Edit `title`, `location`, `date`, `tag`, dan `caption` sesuai momen kamu.
 * 4. Kamu bisa menambah objek baru sebanyak yang kamu mau. 3D Spiral & Grid
 *    akan otomatis menyesuaikan!
 * ============================================================================
 */

export const ALBUM_ITEMS = [
  {
    id: "album-01",
    frame: "FRAME 01",
    title: "Late Night System Modeling",
    tag: "WORKSPACE",
    location: "Palembang",
    date: "Des 2026",
    image: "./assets/album/frame-01.svg?v=20261231",
    caption:
      "Sketsa ERD, alur tabel MySQL, dan secangkir kopi sebelum mulai ngoding fitur inti di VS Code.",
  },
  {
    id: "album-02",
    frame: "FRAME 02",
    title: "DN360 Palembang · Live Launch",
    tag: "LIVE PRODUCTION",
    location: "Talang Betutu, PLG",
    date: "2026",
    image: "./assets/projects/dn360-home.png",
    caption:
      "Tampilan antarmuka produksi asli sistem rental kamera 360° Insta360 X5 & X3 dengan booking 5 langkah dan validasi stok real-time di Palembang.",
  },
  {
    id: "album-03",
    frame: "FRAME 03",
    title: "SolvaTechno UI Explorations",
    tag: "@SOLVATECHNO",
    location: "Figma Canvas",
    date: "2026",
    image: "./assets/album/frame-03.svg?v=20261231",
    caption:
      "Eksperimen layout gelap, tipografi editorial, dan komponen mobile-first yang dibagikan di Instagram @solvatechno.",
  },
  {
    id: "album-04",
    frame: "FRAME 04",
    title: "Information Systems Class Notes",
    tag: "CAMPUS LIFE",
    location: "Palembang",
    date: "2026",
    image: "./assets/album/frame-04.svg?v=20261231",
    caption:
      "Diskusi analisis sistem, diagram DFD Level 0–1, dan pemodelan UML bareng teman satu angkatan Sistem Informasi.",
  },
  {
    id: "album-05",
    frame: "FRAME 05",
    title: "SolvaPOS · Live Demo & .exe",
    tag: "LIVE SHIPPED",
    location: "GitHub Pages · Win",
    date: "2026",
    image: "./assets/projects/solvapos-pos.png",
    caption:
      "Aplikasi kasir & inventori UMKM berbasis PHP Native + MySQL RBAC, antarmuka frosted glass, demo interaktif online, dan build desktop Windows (.exe).",
  },
  {
    id: "album-06",
    frame: "FRAME 06",
    title: "SiBimbingan · Laravel 11 & API",
    tag: "LARAVEL 11",
    location: "Palembang, ID",
    date: "2026",
    image: "./assets/projects/sibimbingan-dashboard.png?v=20261231",
    caption:
      "Portal tracking bimbingan skripsi 3-role (Mahasiswa, Dosen, Admin) berbasis Laravel 11, grafik cincin 3-ring SVG, cetak Kartu Kendali A4, dan REST API v1.",
  },
];
