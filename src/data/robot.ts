// Percakapan robot. Semua jawaban sudah ditentukan, tidak memakai AI dan tidak ada kolom ketik.
//   tanya   = teks tombol, juga muncul sebagai balon pengunjung
//   jawab   = balon robot, `isi` = daftar poin (opsional)
//   topik   = disebut di pesan WhatsApp; '' menghapus topik; kosongkan untuk mempertahankan topik lama
//   lanjut  = id topik berikutnya
import { layanan } from './layanan';
import { perusahaan as p } from './perusahaan';

/** Saklar robot. Ubah ke `true` untuk menampilkannya lagi. */
export const robotAktif: boolean = false;

export interface Topik { tanya: string; jawab: string; isi?: string[]; topik?: string; lanjut: string[] }

export const salam = 'Halo! Saya robot TMT. Mau tanya apa?';

const perLayanan: Record<string, Topik> = Object.fromEntries(
  layanan.map((l) => [`layanan-${l.id}`, { tanya: l.judul, jawab: l.ringkas, isi: l.isi, topik: l.judul.toLowerCase(), lanjut: ['layanan', 'menu'] }]),
);

export const topik: Record<string, Topik> = {
  menu: { tanya: 'Kembali ke menu utama', jawab: 'Silakan pilih yang ingin Anda ketahui.', lanjut: ['layanan', 'masalah', 'sewa', 'pengadaan', 'penawaran', 'kontak'] },
  layanan: { tanya: 'Layanan apa saja yang tersedia?', jawab: 'Kami punya enam layanan. Mana yang ingin Anda lihat?', lanjut: Object.keys(perLayanan) },
  ...perLayanan,
  masalah: { tanya: 'Saya punya masalah IT', jawab: 'Situasi mana yang paling mirip dengan yang Anda alami?', lanjut: ['m-server', 'm-kantor', 'm-data', 'm-tim', 'm-manual'] },
  'm-server': { tanya: 'Server tua atau sering down', jawab: 'Kami bantu memilih server pengganti, memindahkan sistem, dan menyiapkan backup.', topik: 'server tua atau sering down', lanjut: ['layanan-infra', 'menu'] },
  'm-kantor': { tanya: 'Membuka kantor baru', jawab: 'Jaringan, internet, PABX, CCTV, dan perangkat kerja bisa kami siapkan dalam satu paket pekerjaan.', topik: 'kebutuhan IT kantor baru', lanjut: ['layanan-telko', 'menu'] },
  'm-data': { tanya: 'Khawatir data bocor atau kena virus', jawab: 'Firewall, antivirus, dan data loss prevention menutup celah dari jaringan sampai laptop karyawan.', topik: 'keamanan data', lanjut: ['layanan-aman', 'menu'] },
  'm-tim': { tanya: 'Tim IT terbatas atau belum ada', jawab: 'Engineer on site dan layanan maintenance menangani operasional IT harian Anda.', topik: 'dukungan tim IT', lanjut: ['layanan-rawat', 'menu'] },
  'm-manual': { tanya: 'Pekerjaan masih dicatat manual', jawab: 'Kami bisa membuat aplikasi custom, sistem klinik, atau sistem hotel yang mengikuti alur kerja Anda.', topik: 'pembuatan aplikasi', lanjut: ['layanan-app', 'menu'] },
  sewa: { tanya: 'Bisa sewa laptop atau perangkat kantor?', jawab: 'Bisa. Untuk penawaran, siapkan jumlah unit, spesifikasi, dan lama sewa. Yang bisa disewa:', isi: layanan.find((l) => l.id === 'sewa')!.isi, topik: 'sewa perangkat kantor', lanjut: ['penawaran', 'menu'] },
  pengadaan: { tanya: 'Bisa lewat INAPROC atau LPSE?', jawab: 'Bisa. Instansi dapat berbelanja melalui Katalog Elektronik INAPROC dan LPSE. Kirimkan spesifikasi atau kode paket Anda, dan tim sales kami bantu menyiapkannya.', topik: 'pengadaan INAPROC / LPSE', lanjut: ['layanan', 'menu'] },
  penawaran: { tanya: 'Bagaimana cara minta penawaran?', jawab: `Kirim kebutuhan Anda lewat WhatsApp atau ke ${p.emailSales}. Sebutkan:`, isi: ['Layanan atau perangkat yang dibutuhkan', 'Jumlah unit atau pengguna', 'Target waktunya'], lanjut: ['layanan', 'menu'] },
  kontak: { tanya: 'Di mana kantornya dan bagaimana menghubungi?', jawab: `Kantor kami di ${p.alamat.jalan}, ${p.alamat.kota}.`, isi: [`Telepon ${p.telepon.tampil}`, `WhatsApp ${p.whatsapp.tampil}`, p.emailInfo], topik: '', lanjut: ['penawaran', 'menu'] },
};
