import { Materi } from "../../types/edukasi";

export const materiReport2: Materi = {
  id: "report-2",
  bab: "BAB 2",
  judul: "Laporan Perubahan Modal",
  konten: [
    { type: "h2", text: "A. Pengertian" },
    {
      type: "p",
      text: "Laporan perubahan modal (atau ekuitas) adalah laporan yang menunjukkan perubahan modal pemilik selama periode tertentu.",
    },

    { type: "h2", text: "B. Faktor yang Mempengaruhi Perubahan Modal" },
    { type: "subtitle", text: "Penambah Modal:" },
    { type: "p", text: "• Laba bersih\n• Investasi tambahan" },
    { type: "subtitle", text: "Pengurang Modal:" },
    { type: "p", text: "• Rugi\n• Prive (pengambilan sendiri) / dividen" },

    { type: "h2", text: "C. Unsur-Unsur" },
    {
      type: "p",
      text: "• Modal awal\n• Tambahan investasi\n• Laba/rugi\n• Prive/dividen\n• Modal akhir",
    },

    { type: "h2", text: "D. Rumus" },
    {
      type: "formula",
      text: "Modal Akhir = Modal Awal + Investasi + Laba - Prive",
    },

    { type: "h2", text: "Contoh Laporan Perubahan Modal" },
    {
      type: "highlight",
      text: "CV. Servis Motor\nPeriode 31 Desember 2021\n\nModal Tuan Andy 1 Desember 2021: Rp 20.000.000\nLaba Bersih Bulan 31 Desember 2021: Rp 4.500.000\nSubtotal: Rp 24.500.000\nPrive Tuan Andy: (Rp 1.500.000)\n\nModal Tuan Andy 31 Desember 2021: Rp 23.000.000",
    },
  ],
  kuis: [],
};
