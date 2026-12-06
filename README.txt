RULL VOLTA — ANDROID GAMING LAB
============================================================

STRUKTUR FILE WEBSITE
- index.html : Struktur utama halaman web Rull Volta
- style.css  : Tampilan tema hitam & ungu neon serta responsive layout (HP, tablet, desktop)
- posts.js   : Daftar postingan yang ditampilkan di halaman utama
- app.js     : Sistem filter kategori & render kartu postingan / embed video YouTube
- README.txt : Panduan penggunaan dan pengelolaan postingan

PERBAIKAN UTAMA YANG DILAKUKAN
1. Memperbaiki bug lebar viewport di Chrome Android (ruang kosong hitam di sisi kanan layar)
   yang disebabkan oleh elemen latar belakang (.ambient-two) dengan posisi absolut di luar
   batas kanan layar (right: -340px) tanpa pembungkus overflow.
2. Membungkus efek cahaya neon ke dalam .ambient-layer (position: fixed; overflow: hidden)
   serta menormalkan lebar html & body (width: 100%; overflow-x: hidden).
3. Merapikan layout responsif untuk:
   - Mobile (<= 640px): Navbar penuh lebar layar, hero menyesuaikan layar tanpa overflow,
     kartu postingan 1 kolom penuh lebar container, video YouTube proporsional 16:9.
   - Tablet (641px - 960px): Grid 2 kolom seimbang dan spacing proporsional.
   - Desktop (>= 961px): Hero 2 kolom seimbang dan grid postingan 3 kolom rapi.
4. Mempertahankan video review YouTube (https://youtu.be/HEkiMm3xV-8) di kategori
   Game Review beserta sistem filter kategori dan penambahan postingan via posts.js.

CARA UPLOAD KE GITHUB PAGES
1. Ekstrak file ZIP ini.
2. Buka repository GitHub milikmu (rullvolta.github.io).
3. Upload dan timpa file lama dengan: index.html, style.css, app.js, posts.js, dan README.txt
   di root repository (jangan di dalam subfolder agar GitHub Pages langsung membacanya).
4. Klik "Commit changes", tunggu 1-2 menit, lalu refresh browser (hard refresh jika perlu).

CARA MENAMBAH POSTINGAN BARU
1. Buka file posts.js.
2. Tambahkan objek postingan baru di dalam array window.RULL_POSTS = [ ... ].
3. Kategori yang valid: "Game Review", "Mod & Download", atau "Tutorial".
4. Jika postingan memiliki video YouTube, tambahkan properti video: "ID_VIDEO_YOUTUBE".
5. Simpan file posts.js dan commit ke repository GitHub.

CONTOH FORMAT POSTINGAN
{
  title: "Judul Review atau Mod Game",
  category: "Game Review",
  date: "6 Desember 2026",
  description: "Hasil pengujian FPS, suhu, dan setting grafik di Helio G99.",
  cover: "NAMA GAME",
  url: "https://youtu.be/HEkiMm3xV-8",
  video: "HEkiMm3xV-8"
}
