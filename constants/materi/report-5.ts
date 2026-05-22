import { Materi } from "../../types/edukasi";

export const materiReport5: Materi = {
  id: "report-5",
  bab: "BAB 5",
  judul: "Catatan Atas Laporan Keuangan (CALK)",
  konten: [
    { type: "h2", text: "A. Pengertian" },
    {
      type: "p",
      text: "Catatan atas laporan keuangan adalah penjelasan rinci mengenai laporan keuangan. Tujuannya adalah agar laporan lebih mudah dipahami.",
    },

    { type: "h2", text: "B. Fungsi CALK" },
    {
      type: "p",
      text: "• Menjelaskan kebijakan akuntansi\n• Memberikan rincian akun\n• Memberikan informasi tambahan",
    },

    { type: "h2", text: "C. Isi CALK" },
    { type: "subtitle", text: "1. Informasi Umum" },
    { type: "p", text: "• Nama perusahaan\n• Bidang usaha\n• Domisili" },
    { type: "subtitle", text: "2. Kebijakan Akuntansi" },
    {
      type: "p",
      text: "• Metode persediaan\n• Penyusutan\n• Pengakuan pendapatan",
    },
    { type: "subtitle", text: "3. Penjelasan Akun" },
    { type: "p", text: "• Rincian kas\n• Piutang\n• Utang" },
    { type: "subtitle", text: "4. Informasi Tambahan" },
    {
      type: "p",
      text: "• Kontingensi: keadaan atau situasi yang masih diliputi ketidakpastian, berada di luar jangkauan, dan diperkirakan mungkin terjadi (bisa juga tidak) di masa depan.",
    },
  ],
  kuis: [],
};
