import { Materi } from "../../types/edukasi";

export const materiReport4: Materi = {
  id: "report-4",
  bab: "BAB 4",
  judul: "Laporan Arus Kas",
  konten: [
    { type: "h2", text: "A. Pengertian" },
    {
      type: "p",
      text: "Laporan arus kas adalah laporan yang menunjukkan uang masuk dan uang keluar perusahaan.",
    },

    { type: "h2", text: "B. Tujuan" },
    {
      type: "p",
      text: "• Mengetahui dari mana kas berasal\n• Mengetahui untuk apa kas digunakan\n• Menilai kemampuan membayar utang",
    },

    { type: "h2", text: "C. Jenis Arus Kas" },
    { type: "subtitle", text: "1. Aktivitas Operasi" },
    {
      type: "p",
      text: "Kegiatan utama perusahaan sehari-hari.\nContoh: Penerimaan pelanggan, Pembayaran gaji",
    },
    { type: "subtitle", text: "2. Aktivitas Investasi" },
    {
      type: "p",
      text: "Kegiatan membeli atau menjual aset tetap.\nContoh: Pembelian mesin, Penjualan kendaraan",
    },
    { type: "subtitle", text: "3. Aktivitas Pendanaan" },
    {
      type: "p",
      text: "Kegiatan yang berhubungan dengan modal dan utang.\nContoh: Penerbitan saham, Pembayaran dividen, pinjaman bank, tambahan pemilik modal",
    },

    { type: "h2", text: "Contoh Laporan Arus Kas" },
    {
      type: "highlight",
      text: "PT. Ajaib (Metode Tidak Langsung)\nPeriode 31 Desember 2016\n\n--- AKTIVITAS OPERASI ---\nPendapatan Bersih: 1.545.000\nKenaikan Piutang: (23.000)\nKenaikan Utang Usaha: 300.000\nKenaikan Utang Karyawan: 138.000\nKenaikan Utang Pajak: 644.000\nKeuntungan Dari Penjualan Perlengkapan: (45.000)\nKeuntungan Dari Penjualan Tanah: (400.000)\nBeban Amortisasi Paten: 16.000\nBeban Depresiasi Kendaraan: 25.000\nBeban Depresiasi Gedung: 40.000\nKas Diterima Dari Aktivitas Operasi: 2.240.000\n\n--- AKTIVITAS INVESTASI ---\nPenjualan Perlengkapan: 65.000\nPembelian Perlengkapan: (12.000)\nPenjualan Tanah: 1.400.000\nPembelian Tanah: (1.500.000)\nPembelian Kendaraan: (50.000)\nPembelian Gedung: (100.000)\nKas Digunakan Untuk Aktivitas Investasi: (197.000)\n\n--- AKTIVITAS PENDANAAN ---\nPembayaran Dividen: (2.553.000)\nPenerbitan Saham Biasa: 500.000\nKas Digunakan Untuk Aktivitas Pendanaan: (2.053.000)\n\nKas (1 Januari 2015): 100.000\nKas Digunakan: (10.000)\nKas (31 Desember 2015): 90.000",
    },
  ],
  kuis: [],
};
