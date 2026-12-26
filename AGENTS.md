# Panduan untuk AI agent

Website satu halaman untuk PT Trimitra Mandiri Teknologi (TMT), perusahaan solusi ICT di Jakarta Selatan. Tujuannya membuat calon klien (instansi pemerintah dan perusahaan) yakin lalu menghubungi lewat WhatsApp. **Sebagian besar pengunjung memakai HP.**

Baca `README.md` untuk perintah dan letak konten.

## Aturan yang tidak boleh dilanggar

1. **Tanpa bentuk membulat.** Tidak ada `border-radius`, lingkaran, kapsul, perisai, atau gelembung bulat. Sudut selalu siku, aksen memakai potongan miring (`clip-path`). Lingkaran hanya boleh ada di dalam logo resmi pihak lain.
2. **Jangan mengarang fakta.** Tidak ada testimoni, jumlah proyek, tahun berdiri, sertifikasi, SLA, atau harga kecuali diberikan pemilik. Jika data belum ada, tanyakan.
3. **Robot tidak punya kolom ketik dan tidak memakai AI.** Semua pertanyaan dan jawaban berasal dari `src/data/robot.ts`.
4. **HP lebih dulu.** Tulis gaya HP sebagai dasar, lalu `@media (min-width: ...)`. Target sentuh minimal 44px, isi formulir minimal 16px, dan tidak boleh ada gulir ke samping pada lebar 320px.
5. **Bahasa Indonesia** untuk semua teks, dengan kalimat pendek dan lugas. Sapa pengunjung dengan "Anda".
6. **Konten di `src/data`,** bukan ditulis langsung di komponen. Pengecualian: judul dan pengantar section.
7. **Jangan menambah framework UI** (React, Vue, Tailwind) atau pustaka animasi. Cukup Astro, CSS, dan skrip kecil per komponen.

## Struktur

```
src/
  data/         perusahaan, layanan, konten, robot
  layouts/      Dasar.astro: <head>, SEO, data terstruktur
  components/   satu berkas per section
  scripts/      hero3d.js: logo 3D (three.js)
  styles/       global.css: token dan gaya bersama
  assets/       gambar yang diproses Astro
  pages/        index.astro, 404.astro
public/         favicon, gambar pratinjau, robots.txt, .htaccess
```

## Desain

| Token | Nilai | Pemakaian |
|---|---|---|
| `--biru` | `#004d90` | Warna utama |
| `--biru-tua` | `#002a52` | Tentang, footer, kepala panel robot |
| `--hijau` | `#008136` | Aksen, pengadaan, garis miring di header |
| `--kuning` | `#ffde59` | Tombol utama dan section cara kerja |
| `--tinta` | `#0b2340` | Teks |

Judul memakai Poppins 600/700, isi memakai Instrument Sans. Keduanya disimpan lokal lewat Fontsource.

Titik ubah tata letak: **761px** (tablet, bar bawah HP hilang), **900px** (dua kolom, menu lengkap), **1000px** (layanan menjadi panel miring).

## Hal yang mudah rusak

- **`Layanan.astro`** memakai satu markup untuk dua tampilan: akordeon di bawah 1000px, panel miring di atasnya. Status terbuka disimpan di atribut `data-buka`. Uji keenam panel di 1000, 1180, 1440, dan 1920px, dan pastikan objek 3D tidak menimpa daftar.
- **`hero3d.js`** terkunci di `three@0.128.0`. Versi lebih baru mengubah pengelolaan warna, jadi jangan dinaikkan begitu saja. Skrip ini dimuat setelah halaman selesai. Gambar diam tetap tampil jika WebGL gagal, mode hemat data aktif, atau skrip belum siap.
- **`robot.webp`** berisi 8 pose berjajar dengan lebar sama. Jika diganti, jumlah dan urutannya harus tetap.
- **Tombol layanan** (`data-isi-form`) mengisi formulir di layar lebar, tetapi langsung membuka WhatsApp di HP. `href` harus selalu berupa tautan WhatsApp yang valid supaya tetap berfungsi tanpa JavaScript.
- **Gerakan** harus berhenti saat `prefers-reduced-motion` aktif.
- **FAQ** di `konten.ts` juga menjadi data terstruktur untuk Google. Keduanya otomatis sama, jangan dipisah.

## Setelah setiap perubahan

1. `npm run build` harus selesai tanpa error. Peringatan ukuran `hero3d` wajar.
2. Periksa di lebar 320, 390, 820, 1000, dan 1440px.
3. Coba robot, formulir, menu HP, dan keenam layanan.

## Pengembangan berikutnya

Kerjakan hanya jika pemilik memintanya:

- **Studi kasus** setelah section layanan. Butuh nama klien, pekerjaan, dan hasil dari pemilik.
- **Halaman per layanan** di `src/pages/layanan/[id].astro`, dibuat dari `layanan.ts`. Isi harus cukup dan berbeda di tiap halaman, bukan salinan dari beranda.
- **Artikel** memakai Content Collections Astro.
