RULL VOLTA — WEBSITE

FILE WEBSITE
- index.html : struktur halaman dan kategori
- style.css  : desain/tampilan website
- posts.js   : daftar postingan yang tampil di halaman utama
- app.js     : fungsi filter dan tampilan kartu postingan

CARA MENAMBAH POSTINGAN
1. Buka posts.js.
2. Tambahkan objek postingan baru di dalam window.RULL_POSTS = [ ... ].
3. Isi semua kolom: title, category, date, description, cover, url.
4. Kategori harus salah satu dari: Game Review, Mod & Download, Tutorial.
5. Jika ada lebih dari satu postingan, beri koma di antara objek. Jangan beri koma setelah objek terakhir.
6. Upload/replace posts.js di repository GitHub lalu Commit changes.
7. Tunggu GitHub Pages memperbarui website, lalu refresh browser.

CONTOH
{
  title: "Judul artikel atau game",
  category: "Game Review",
  date: "6 Desember 2026",
  description: "Ringkasan singkat isi postingan.",
  cover: "NAMA GAME",
  url: "https://link-tujuan.com"
}

CATATAN
- FPS Test sudah digabung ke Game Review. Masukkan hasil FPS, suhu, setting grafik, dan gameplay dalam satu postingan review.
- Untuk link download, gunakan URL langsung yang memang bisa diakses pembaca.
- Website GitHub Pages bersifat statis. Posting dilakukan dengan mengedit posts.js dan commit ke GitHub; belum ada panel admin/login bawaan.


UPDATE V3:
- Video review YouTube pertama sudah ditambahkan ke kategori Game Review.
- Video dapat diputar langsung dari kartu postingan dan tetap memiliki tautan Buka.
- Layout kartu dan beberapa ukuran desktop/mobile dirapikan.

Untuk mengganti judul/deskripsi video, edit posts.js. Properti video berisi ID video YouTube, bukan seluruh URL.
