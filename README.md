# Website PT Trimitra Mandiri Teknologi

Landing page statis dengan [Astro](https://astro.build). Hasil build berupa HTML, CSS, dan JavaScript biasa, tanpa database dan tanpa Node.js di server.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di folder dist/
npm run preview   # melihat hasil build
```

## Mengubah isi

| Yang diubah | Berkas |
|---|---|
| Nomor, email, alamat, judul dan deskripsi SEO | `src/data/perusahaan.ts` |
| Enam layanan | `src/data/layanan.ts` |
| Masalah, cara kerja, FAQ, pelanggan, merek | `src/data/konten.ts` |
| Percakapan robot, dan saklar tampil/tidak (`robotAktif`) | `src/data/robot.ts` |
| Warna, font, jarak | `src/styles/global.css` |

Menambah logo: simpan `.webp` di `src/assets/pelanggan` atau `src/assets/merek`, lalu tambahkan namanya di `konten.ts`.

## Memasang di hosting (cPanel)

1. Cadangkan website lama.
2. Jalankan `npm run build`.
3. Unggah **isi** folder `dist/` ke `public_html`, termasuk berkas tersembunyi `.htaccess`. `index.html` harus berada langsung di `public_html`.
4. Aktifkan SSL, lalu buka https://www.trimitra-teknologi.co.id.
5. Daftarkan situs di Google Search Console dan kirim `https://www.trimitra-teknologi.co.id/sitemap-index.xml`.

Untuk Cloudflare Pages atau Netlify: perintah build `npm run build`, folder hasil `dist`.

## Periksa sebelum tayang

- [ ] Nomor WhatsApp +62 813 8547 5003 aktif di WhatsApp
- [ ] Empat langkah cara kerja sesuai proses TMT
- [ ] Status INAPROC dan LPSE masih berlaku
- [ ] Domain utama memakai `www` atau tidak. Jika tidak, ubah `site` di `astro.config.mjs` dan alamat di `public/robots.txt`
- [ ] Logo beresolusi tinggi menggantikan potongan dari brosur, terutama Dinas Sumber Daya Air yang terpotong
