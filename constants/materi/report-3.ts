import { Materi } from "../../types/edukasi";

export const materiReport3: Materi = {
  id: "report-3",
  bab: "BAB 3",
  judul: "Laporan Posisi Keuangan (Neraca)",
  konten: [
    { type: "h2", text: "A. Pengertian" },
    {
      type: "p",
      text: "Laporan posisi keuangan adalah laporan yang menunjukkan Aset, Liabilitas, dan Ekuitas pada tanggal tertentu.",
    },

    { type: "h2", text: "B. Persamaan Dasar Akuntansi" },
    { type: "formula", text: "Aset = Liabilitas + Ekuitas" },

    { type: "h2", text: "C. Unsur-Unsur Neraca" },
    { type: "subtitle", text: "ASET" },
    {
      type: "p",
      text: "a. Aset Lancar\nAset yang dapat dicairkan ≤ 1 tahun.\nContoh: Kas, Piutang, Persediaan\n\nb. Aset Tetap\nDigunakan jangka panjang.\nContoh: Tanah, Gedung, Mesin\n\nc. Aset Tak Berwujud\nAset yang tidak memiliki bentuk fisik.\nContoh: Hak paten, merek dagang, goodwill",
    },

    { type: "subtitle", text: "LIABILITAS / UTANG" },
    {
      type: "p",
      text: "a. Liabilitas Jangka Pendek\nJatuh tempo ≤ 1 tahun.\nContoh: Utang usaha, Utang gaji\n\nb. Liabilitas Jangka Panjang\nJatuh tempo > 1 tahun.\nContoh: Utang obligasi, pinjaman bank",
    },

    { type: "subtitle", text: "EKUITAS" },
    {
      type: "p",
      text: "Ekuitas adalah hak pemilik atas perusahaan.\nKomponen:\n• Modal pemilik\n• Modal saham\n• Laba ditahan",
    },

    { type: "h2", text: "Contoh Neraca" },
    {
      type: "highlight",
      text: "PT Perusahaan Anda\n30 September 2019\n\n--- ASET LANCAR ---\nKas: 6.907.000\nBank Merdeka: 8.000.000\nBank Sejahtera: 15.000.000\nPiutang Dagang: 34.510.000\nPiutang Lain-lain: -\nPersediaan Barang: 22.000.000\nSewa Dibayar Dimuka: 3.500.000\nJumlah Aktiva Lancar: 89.917.000\n\n--- ASET TETAP ---\nKendaraan: 110.000.000\nPeralatan Kantor: 12.500.000\nAkum. Peny. Kendaraan: (5.500.000)\nAkum. Peny. Peralatan Kantor: (620.000)\nJumlah Aktiva Tetap: 116.380.000\nTOTAL AKTIVA: 206.297.000\n\n--- KEWAJIBAN ---\nHutang Dagang: 104.100.000\nHutang Lain-lain: -\nJumlah Kewajiban: 104.100.000\n\n--- EKUITAS ---\nModal: 40.000.000\nLaba Ditahan: 61.430.000\nLaba Bersih: 767.000\nJumlah Ekuitas: 102.197.000\nTOTAL KEWAJIBAN DAN EKUITAS: 206.297.000",
    },
  ],
  kuis: [],
};
