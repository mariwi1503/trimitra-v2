// Enam layanan. `id` dipakai sebagai nama gambar di src/assets/layanan dan topik di robot.
export interface Layanan {
  id: string;
  judul: string;
  pendek: string;
  ringkas: string;
  isi: string[];
}

export const layanan: Layanan[] = [
  {
    id: 'infra',
    judul: 'Infrastruktur server dan jaringan',
    pendek: 'Server dan jaringan',
    ringkas: 'Fondasi data center dan kantor Anda, dari pengadaan perangkat sampai migrasi.',
    isi: ['Server dan data center', 'Perangkat endpoint', 'Perangkat jaringan', 'Firewall', 'Perangkat scanning', 'Migrasi dan instalasi server'],
  },
  {
    id: 'aman',
    judul: 'Software dan keamanan data',
    pendek: 'Software dan keamanan',
    ringkas: 'Lisensi dan perlindungan untuk setiap perangkat yang terhubung.',
    isi: ['Lisensi baru dan perpanjangan', 'Antivirus', 'Data loss prevention', 'Network monitoring', 'Endpoint management'],
  },
  {
    id: 'sewa',
    judul: 'Sewa komputer dan perangkat kantor',
    pendek: 'Sewa perangkat',
    ringkas: 'Perangkat siap pakai untuk proyek, acara, atau tim baru tanpa membeli unit.',
    isi: ['Laptop dan PC', 'Server dan jaringan', 'Printer dan scanner', 'Access point / Wi-Fi'],
  },
  {
    id: 'telko',
    judul: 'Managed service telekomunikasi',
    pendek: 'Telekomunikasi',
    ringkas: 'Koneksi dan komunikasi kantor yang kami kelola, sehingga tim Anda fokus bekerja.',
    isi: ['Managed internet', 'Managed PABX', 'Local loop dan colocation', 'Managed VPS', 'CCTV dan pengawasan'],
  },
  {
    id: 'rawat',
    judul: 'Implementasi dan maintenance',
    pendek: 'Implementasi',
    ringkas: 'Tenaga teknis untuk memasang, menjaga, dan mengganti perangkat saat dibutuhkan.',
    isi: ['Implementasi profesional', 'Tenaga kerja IT', 'Unit backup', 'Engineer on site (EOS)'],
  },
  {
    id: 'app',
    judul: 'Pengembangan aplikasi dan website',
    pendek: 'Aplikasi dan website',
    ringkas: 'Sistem yang mengikuti alur kerja Anda, termasuk untuk klinik dan perhotelan.',
    isi: ['Aplikasi custom', 'Aplikasi hospitality', 'Sistem informasi klinik', 'Website dan hosting'],
  },
];
