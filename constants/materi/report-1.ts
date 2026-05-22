import { Materi } from "../../types/edukasi";

export const materiReport1: Materi = {
  id: "report-1",
  bab: "BAB 1",
  judul: "Laporan Laba Rugi",
  konten: [
    { type: "h2", text: "A. Pengertian" },
    {
      type: "p",
      text: "Laporan laba rugi adalah laporan yang menunjukkan pendapatan dan beban perusahaan selama periode tertentu sehingga menghasilkan laba atau rugi.",
    },
    {
      type: "highlight",
      text: "Jika:\nPendapatan > Beban = Laba\nPendapatan < Beban = Rugi",
    },

    { type: "h2", text: "B. Tujuan Laporan Laba Rugi" },
    {
      type: "p",
      text: "• Mengetahui keuntungan / kerugian\n• Menilai kinerja usaha\n• Menjadi dasar pengambilan keputusan",
    },

    { type: "h2", text: "C. Unsur-Unsur Laporan Laba Rugi" },
    { type: "subtitle", text: "1. Pendapatan (Revenue)" },
    {
      type: "p",
      text: "Pendapatan adalah uang yang diperoleh perusahaan dari kegiatan usaha. Contoh: Penjualan barang, Pendapatan jasa, Pendapatan bunga.",
    },
    { type: "subtitle", text: "2. Beban (Expense)" },
    {
      type: "p",
      text: "Beban adalah biaya yang dikeluarkan perusahaan untuk menjalankan usaha. Contoh: Beban gaji, Beban listrik, Beban penyusutan.",
    },
    { type: "subtitle", text: "3. Laba" },
    { type: "p", text: "Laba adalah keuntungan perusahaan." },
    { type: "formula", text: "Laba = Pendapatan - Beban" },
    { type: "subtitle", text: "4. Kerugian" },
    {
      type: "p",
      text: "Rugi terjadi jika beban lebih besar daripada pendapatan.",
    },

    { type: "h2", text: "D. Jenis Laporan Laba Rugi" },
    { type: "subtitle", text: "1. Single Step" },
    {
      type: "p",
      text: "Semua pendapatan dijumlahkan lalu dikurangi seluruh beban.\nKelebihan: Sederhana dan mudah dibuat.\nKekurangan: Informasi kurang rinci.",
    },
    { type: "formula", text: "Laba Bersih = Total Pendapatan - Total Beban" },

    { type: "subtitle", text: "2. Multiple Step" },
    {
      type: "p",
      text: "Pendapatan dan beban dikelompokkan berdasarkan jenis.\nTahapan:\n1) Penjualan Bersih\n2) Harga Pokok Penjualan (HPP)\n3) Laba Kotor\n4) Beban Operasional\n5) Laba Operasi\n6) Pendapatan/Beban Lain\n7) Laba Bersih",
    },
    {
      type: "p",
      text: "Komponen Multiple Step:\n• Penjualan Bersih = Penjualan - Retur - Potongan\n• Harga Pokok Penjualan (HPP) = Biaya barang yang dijual.\n• Laba Kotor = Penjualan Bersih - HPP\n• Laba Operasi = Laba Kotor - Beban Operasional\n• Laba Bersih = Laba Sebelum Pajak - Pajak",
    },

    { type: "h2", text: "Contoh Laporan Laba Rugi Single Step" },
    {
      type: "highlight",
      text: "PT Subur Jaya, Periode Maret 2013\n\nPENDAPATAN:\nPenjualan Bersih: Rp 775.000.000\nPendapatan Sewa: Rp 16.500.000\nTotal Pendapatan: Rp 791.500.000\n\nBEBAN:\nHarga Pokok Penjualan: Rp 315.000.000\nBeban Penjualan: Rp 14.500.000\nBeban Administrasi: Rp 9.000.000\nBeban Bunga: Rp 6.500.000\nBeban Lain-Lain Bersih: Rp 6.000.000\nTotal Beban: Rp 351.000.000\n\nLaba Sebelum Pajak: Rp 440.500.000\nPajak: Rp 132.000.000\nLaba Bersih: Rp 308.500.000",
    },
  ],
  kuis: [],
};
