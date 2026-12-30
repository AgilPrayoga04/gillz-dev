# giilzdev.cv | Portofolio Personal Agil Prayoga

Website portofolio statis yang ringan, responsif (PC & HP), orisinal (System Analyst × Blueprint Cyan Architecture), dan siap di-deploy ke **Cloudflare Pages (`*.pages.dev`)** tanpa *build step*.

## Struktur Folder

```text
├── index.html          # Halaman utama (Dossier Hero, System Pipeline, Projects, Roadmap, Album 3D, Ecosystem, Contact)
├── css/
│   └── styles.css      # Desain 80/20 (Obsidian x Blueprint Cyan, topografi bergerak, Pipeline, Cards/List, 3D Spiral Album, Lightbox)
├── data/
│   ├── projects.js     # File data proyek selesai, Public Roadmap, Current Focus, System Pipeline, & kontak
│   └── album.js        # File data foto untuk section Visual Album 3D Spiral & Grid
├── js/
│   └── main.js         # Logika Live Phase Console, Pipeline Inspector, Cards/List, Markdown modal, 3D Spiral Album, Lightbox, Copy • Open ↗
├── assets/
│   ├── favicon.svg     # Ikon browser giilzdev.cv
│   └── album/          # Folder tempat menaruh foto-foto asli kamu (.jpg / .webp / .png)
└── README.md
```

## Cara Memasukkan Foto Asli ke Album 3D Spiral

1. Copy foto-foto kamu (disarankan format `.webp` atau `.jpg` ukuran ringan < 500KB) ke folder **`assets/album/`**.
2. Buka [`data/album.js`](./data/album.js), lalu ubah path `image` beserta judul, tag, lokasi, tanggal, dan caption:
   ```js
   {
     id: "album-01",
     frame: "FRAME 01",
     title: "Momen Ngoding Malam",
     tag: "WORKSPACE",
     location: "Palembang",
     date: "Des 2026",
     image: "./assets/album/foto-kamu.jpg",
     caption: "Cerita singkat di balik foto ini."
   }
   ```
3. Kamu bisa menambah objek baru sebanyak yang diinginkan - panggung **3D Spiral**, mode **Grid**, dan **Photo Lightbox** otomatis menyesuaikan.

## Cara Update Proyek, Roadmap, CV & Current Focus

Cukup edit [`data/projects.js`](./data/projects.js):

- **Mengaktifkan tombol Download CV:** Simpan file PDF kamu sebagai `assets/CV-Agil-Prayoga.pdf`, lalu ubah `cvReady: false` menjadi `cvReady: true` di `SITE_META`.
- **Update strip fokus saat ini:** Edit array `CURRENT_FOCUS`.
- **Centang progres Roadmap:** Ubah `done: false` menjadi `done: true` pada `checklist` - persentase & *progress bar* terhitung otomatis.
- **Ubah status proyek:** Ganti `status` antara `"Blueprint"`, `"In Design"`, atau `"Building"`.
- **Rilis proyek selesai:** Pindahkan objek dari `ROADMAP_PROJECTS` ke `COMPLETED_PROJECTS`, ubah `type: "completed"` dan tambahkan URL `links.live`.

## Cara Deploy ke Cloudflare Pages (`*.pages.dev`)

1. Push folder project ini ke repository GitHub (`AgilPrayoga04`).
2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Pilih repository portofolio kamu.
4. Pada pengaturan build:
   - **Framework preset:** `None`
   - **Build command:** *(kosongkan)*
   - **Build output directory:** `/` *(atau biarkan default root)*
5. Klik **Save and Deploy**. Setiap `git push` otomatis memperbarui situs live kamu.
