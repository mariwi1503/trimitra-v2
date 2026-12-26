// Identitas dan kontak. Ubah di sini, seluruh halaman ikut berubah.
export const perusahaan = {
  nama: 'PT Trimitra Mandiri Teknologi',
  singkatan: 'TMT',
  judulSeo: 'Jasa IT & Solusi ICT Jakarta Selatan | TMT',
  deskripsiSeo:
    'PT Trimitra Mandiri Teknologi: server, jaringan, firewall, lisensi software, sewa laptop, managed service, dan aplikasi custom untuk instansi dan perusahaan.',
  whatsapp: { nomor: '6281385475003', tampil: '+62 813 8547 5003' },
  telepon: { nomor: '+622178839272', tampil: '021 7883 9272' },
  emailSales: 'sales@trimitra-teknologi.co.id',
  emailInfo: 'info@trimitra-teknologi.co.id',
  alamat: {
    jalan: '18 Office Park Tower, lantai 21 unit C, Jl. TB Simatupang No. 18, Kebagusan',
    kota: 'Jakarta Selatan',
    provinsi: 'DKI Jakarta',
    peta: 'https://www.google.com/maps/search/?api=1&query=18+Office+Park+TB+Simatupang+Jakarta+Selatan',
  },
};

export const menu = [
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Pengadaan', href: '/#pengadaan' },
  { label: 'Tentang', href: '/#tentang' },
  { label: 'FAQ', href: '/#faq' },
];

/** Tautan WhatsApp dengan pesan awal. Tanpa topik, pesannya umum. */
export function tautanWa(topik?: string) {
  const pesan = topik ? `Halo TMT, saya ingin bertanya tentang ${topik}.` : 'Halo TMT, saya ingin konsultasi kebutuhan IT.';
  return `https://wa.me/${perusahaan.whatsapp.nomor}?text=${encodeURIComponent(pesan)}`;
}
