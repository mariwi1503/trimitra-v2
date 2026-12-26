// Teks section selain layanan.

/** `layanan` = id layanan yang ikut dicentang di formulir kontak. */
export const masalah = [
  { judul: 'Server sudah tua atau sering down', solusi: 'Kami bantu memilih server pengganti, memindahkan sistem, dan menyiapkan backup.', layanan: ['infra', 'rawat'] },
  { judul: 'Membuka kantor baru dari nol', solusi: 'Jaringan, internet, PABX, CCTV, dan perangkat kerja disiapkan dalam satu paket pekerjaan.', layanan: ['infra', 'telko'] },
  { judul: 'Khawatir data bocor atau kena virus', solusi: 'Firewall, antivirus, dan data loss prevention menutup celah dari jaringan sampai laptop karyawan.', layanan: ['infra', 'aman'] },
  { judul: 'Butuh banyak laptop sementara', solusi: 'Sewa laptop, printer, dan Wi-Fi untuk proyek, pelatihan, atau acara tanpa investasi unit.', layanan: ['sewa'] },
  { judul: 'Tim IT terbatas atau belum ada', solusi: 'Engineer on site dan layanan maintenance menangani operasional IT harian Anda.', layanan: ['rawat'] },
  { judul: 'Pekerjaan masih dicatat manual', solusi: 'Aplikasi custom, sistem klinik, atau sistem hotel yang dibuat mengikuti alur kerja Anda.', layanan: ['app'] },
];

export const langkah = [
  { judul: 'Konsultasi', isi: 'Ceritakan kebutuhan, jumlah pengguna, dan target waktunya lewat WhatsApp atau email.' },
  { judul: 'Rekomendasi', isi: 'Kami menyusun pilihan perangkat dan layanan beserta penawarannya untuk Anda bandingkan.' },
  { judul: 'Implementasi', isi: 'Tim kami mengirim, memasang, dan memigrasikan sistem sampai siap digunakan.' },
  { judul: 'Perawatan', isi: 'Maintenance, unit backup, dan engineer on site tersedia setelah sistem berjalan.' },
];

export const faq = [
  { t: 'Layanan IT apa saja yang disediakan TMT?', j: 'TMT menyediakan infrastruktur server dan jaringan, software dan keamanan data, sewa komputer dan perangkat kantor, managed service telekomunikasi, implementasi dan maintenance, serta pengembangan aplikasi dan website.' },
  { t: 'Apakah TMT melayani pengadaan instansi pemerintah?', j: 'Ya. Pelanggan kami termasuk Kementerian Perdagangan RI serta sejumlah dinas di DKI Jakarta dan Kota Depok. Pengadaan dapat dibahas melalui Katalog Elektronik INAPROC dan LPSE.' },
  { t: 'Apakah bisa sewa laptop dan perangkat kantor?', j: 'Bisa. Tersedia sewa laptop, PC, server, perangkat jaringan, printer, scanner, dan access point Wi-Fi. Sebutkan jumlah unit, spesifikasi, dan lama sewa agar kami dapat menyiapkan penawaran.' },
  { t: 'Merek perangkat dan software apa yang tersedia?', j: 'Dell, HP, Lenovo, Cisco, Aruba, Ruijie, MikroTik, Fortinet, Synology, dan Dell EMC untuk perangkat. Untuk software tersedia Kaspersky, Trend Micro, Ivanti, Veeam, dan Acunetix.' },
  { t: 'Apakah ada teknisi yang ditempatkan di kantor kami?', j: 'Ada. Layanan engineer on site (EOS) menempatkan tenaga teknis di lokasi Anda. Kami juga menyediakan tenaga kerja IT dan unit backup.' },
  { t: 'Bagaimana cara meminta penawaran?', j: 'Isi formulir di halaman ini untuk menyusun pesan WhatsApp, atau kirim kebutuhan Anda ke sales@trimitra-teknologi.co.id. Anda juga dapat menelepon 021 7883 9272.' },
];

/** `file` = nama gambar di src/assets/pelanggan. `tinggi` = tinggi logo di desktop (px). */
export const pelanggan = {
  pemerintah: [
    { file: 'kemendag', nama: 'Kementerian Perdagangan Republik Indonesia', tinggi: 50 },
    { file: 'disparekraf-dki', nama: 'Dinas Pariwisata dan Ekonomi Kreatif Provinsi DKI Jakarta', tinggi: 46 },
    { file: 'sda-dki', nama: 'Dinas Sumber Daya Air DKI Jakarta', tinggi: 56 },
    { file: 'diskominfo-depok', nama: 'Diskominfo Kota Depok', tinggi: 42 },
    { file: 'dlh-dki', nama: 'Dinas Lingkungan Hidup Provinsi DKI Jakarta', tinggi: 82 },
    { file: 'dishub-depok', nama: 'Dinas Perhubungan Kota Depok', tinggi: 82 },
    { file: 'sman39', nama: 'SMA Negeri 39 Jakarta', tinggi: 82 },
  ],
  swasta: [
    { file: 'kredivo', nama: 'Kredivo', tinggi: 54 },
    { file: 'dian-graha-elektrika', nama: 'PT Dian Graha Elektrika', tinggi: 54 },
    { file: 'abhitech', nama: 'Abhitech', tinggi: 54 },
    { file: 'pharos', nama: 'Pharos', tinggi: 78 },
    { file: 'trubus', nama: 'Toko Trubus, PT Trubus Mitra Swadaya', tinggi: 78 },
    { file: 'berca', nama: 'Berca', tinggi: 78 },
  ],
};

export const merek = [
  { file: 'dell', nama: 'Dell' }, { file: 'hp', nama: 'HP' }, { file: 'lenovo', nama: 'Lenovo' },
  { file: 'fortinet', nama: 'Fortinet' }, { file: 'kaspersky', nama: 'Kaspersky' }, { file: 'ruijie', nama: 'Ruijie' },
  { file: 'aruba', nama: 'Aruba' }, { file: 'cisco', nama: 'Cisco' }, { file: 'mikrotik', nama: 'MikroTik' },
  { file: 'dell-emc', nama: 'Dell EMC' }, { file: 'ivanti', nama: 'Ivanti' }, { file: 'veeam', nama: 'Veeam' },
  { file: 'trend-micro', nama: 'Trend Micro' }, { file: 'acunetix', nama: 'Acunetix by Invicti' }, { file: 'synology', nama: 'Synology' },
];
