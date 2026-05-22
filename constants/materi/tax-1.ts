import { Materi } from "../../types/edukasi";

export const taxMateri1: Materi = {
  id: "tax-1",
  bab: "Tax Education",
  judul: "Pajak bagi UMKM",
  konten: [
    {
      type: "p",
      text: "Sebagai seorang pengusaha, memahami pajak adalah hal yang sangat penting, bukan hanya untuk memenuhi kewajiban kepada negara, tetapi juga untuk menjaga usaha tetap legal, tertib, dan berkembang. Banyak pelaku UMKM yang masih menganggap pajak itu rumit, padahal sebenarnya untuk UMKM sistemnya sudah dibuat sederhana oleh pemerintah.",
    },
    {
      type: "p",
      text: "Pada dasarnya, pajak UMKM berfokus pada dua hal utama, yaitu:\n1. Pajak Penghasilan (PPh)\n2. Pajak Pertambahan Nilai (PPN)",
    },
    {
      type: "p",
      text: "Selain itu, pelaku usaha juga perlu memahami apakah usahanya sudah termasuk Pengusaha Kena Pajak (PKP) atau belum, karena ini akan memengaruhi kewajiban pajaknya.",
    },

    { type: "h2", text: "1. Pajak Penghasilan (PPh) UMKM" },
    {
      type: "p",
      text: "Pajak Penghasilan untuk UMKM biasanya menggunakan skema PPh Final 0,5% dari omzet. Ini adalah bentuk penyederhanaan agar UMKM tidak perlu menghitung pajak dari laba yang lebih kompleks.",
    },
    {
      type: "highlight",
      text: "Penjelasan penting:\n- Pajak dihitung dari omzet (pendapatan kotor), bukan laba.\n- Artinya, berapapun keuntungan yang didapat, pajak tetap dihitung dari total penjualan.\n\nKenapa pakai omzet? Karena banyak UMKM belum memiliki pencatatan biaya yang rapi, sehingga lebih mudah jika langsung dihitung dari penjualan.",
    },
    { type: "subtitle", text: "Contoh" },
    {
      type: "p",
      text: "Omzet bulan Maret = Rp20.000.000\nPajak = 0,5% × Rp20.000.000 = Rp100.000",
    },
    {
      type: "p",
      text: "Waktu pembayaran:\n- Dibayar setiap bulan\n- Disetor maksimal tanggal 15 bulan berikutnya",
    },
    {
      type: "p",
      text: "Catatan tambahan:\n- Tarif 0,5% ini hanya berlaku untuk UMKM dengan omzet tertentu (umumnya di bawah Rp4,8 miliar per tahun).\n- Setelah melewati batas waktu tertentu (misalnya beberapa tahun), UMKM bisa beralih ke skema pajak normal.",
    },

    { type: "h2", text: "2. Pajak Pertambahan Nilai (PPN)" },
    {
      type: "p",
      text: "PPN adalah pajak yang dikenakan atas konsumsi barang atau jasa. Yang perlu dipahami, PPN sebenarnya dibayar oleh konsumen, tetapi dipungut oleh pengusaha.",
    },
    {
      type: "highlight",
      text: "Penjelasan sederhana:\nUMKM hanya sebagai “perantara” yang memungut pajak dari pembeli lalu menyetorkannya ke negara.",
    },
    { type: "p", text: "Tarif PPN:\nSaat ini sebesar 12% dikali DPP 11/12" },
    { type: "subtitle", text: "Contoh" },
    {
      type: "p",
      text: "Harga produk = Rp1.000.000\nDPP = Rp1.000.000 x 11/12 = 916.666\nPPN = 12% x 916.666  = Rp110.000\nTotal dibayar pembeli = Rp1.110.000",
    },

    { type: "h2", text: "3. Kapan UMKM Wajib PPN (Status PKP)" },
    {
      type: "p",
      text: "Tidak semua UMKM wajib memungut PPN. Kewajiban ini tergantung apakah usaha tersebut sudah menjadi PKP (Pengusaha Kena Pajak).",
    },
    {
      type: "p",
      text: "Kriteria PKP:\n- Omzet dalam 1 tahun lebih dari Rp4,8 miliar → wajib jadi PKP\n- Di bawah itu → boleh memilih (opsional)",
    },
    {
      type: "p",
      text: "Jika sudah PKP, maka wajib:\n- Memungut PPN dari pelanggan\n- Membuat faktur pajak\n- Menyetor dan melaporkan PPN secara rutin",
    },
    {
      type: "highlight",
      text: "Penjelasan tambahan:\nMenjadi PKP biasanya penting jika:\n- Ingin kerja sama dengan perusahaan besar\n- Ikut proyek pemerintah\n- Ingin terlihat lebih profesional\n\nNamun, konsekuensinya:\n- Administrasi lebih rumit\n- Harus lebih tertib pencatatan",
    },

    { type: "h2", text: "4. Pajak Lain yang Perlu Diketahui UMKM" },
    {
      type: "p",
      text: "Selain PPh Final dan PPN, ada beberapa pajak lain yang mungkin muncul tergantung kondisi usaha.",
    },
    { type: "subtitle", text: "a. PPh Pasal 21" },
    {
      type: "p",
      text: "Pajak atas gaji karyawan. Jika UMKM punya pegawai, wajib memotong pajak ini.",
    },
    { type: "subtitle", text: "b. PPh Pasal 23" },
    {
      type: "p",
      text: "Pajak atas jasa tertentu. Misalnya jasa konsultan, jasa desain, dll.",
    },
    { type: "subtitle", text: "c. Pajak Daerah" },
    {
      type: "p",
      text: "Contohnya: Pajak restoran, Pajak reklame, Pajak hotel. Berlaku sesuai jenis usaha.",
    },
    {
      type: "highlight",
      text: "Penjelasan: Tidak semua UMKM kena semua pajak ini, tergantung aktivitas usahanya.",
    },

    { type: "h2", text: "5. Cara Sederhana Menghitung Pajak UMKM" },
    {
      type: "p",
      text: "Untuk UMKM dengan tarif 0,5%, perhitungan sangat sederhana.",
    },
    {
      type: "p",
      text: "Data yang dibutuhkan: Omzet bulanan\nLangkah:\n1. Tentukan total omzet bulan tersebut\n2. Kalikan dengan 0,5%",
    },
    { type: "subtitle", text: "Contoh" },
    {
      type: "p",
      text: "Omzet = Rp30.000.000\nPajak = 0,5% × Rp30.000.000 = Rp150.000",
    },
    {
      type: "p",
      text: "Penjelasan tambahan:\nBiaya usaha dan laba tidak memengaruhi pajak UMKM 0,5%. Fokus hanya pada total penjualan.",
    },

    { type: "h2", text: "6. Manfaat Memahami Pajak bagi UMKM" },
    {
      type: "p",
      text: "Memahami pajak bukan hanya soal kewajiban, tapi juga strategi bisnis.",
    },
    {
      type: "p",
      text: "Manfaatnya:\n- Menghindari denda dan sanksi\n- Membantu mengatur keuangan usaha\n- Memudahkan pengajuan pinjaman atau investor\n- Meningkatkan kepercayaan pelanggan dan mitra bisnis\n- Membantu usaha naik level (lebih profesional)",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan:
        "Seorang pengusaha yang sudah berstatus PKP menjual barang dengan harga Rp1.000.000. Dalam skema PPN terbaru, dasar pengenaan pajak (DPP) yang digunakan adalah…",
      opsi: ["Rp1.000.000", "Rp110.000", "Rp916.667", "Rp120.000"],
      jawabanBenar: 2,
      pembahasan:
        "Dengan skema DPP nilai lain, DPP dihitung sebesar 11/12 dari harga jual. Jadi, 11/12 × Rp1.000.000 = Rp916.667 (dibulatkan).",
    },
    {
      id: 2,
      pertanyaan:
        "Tarif PPN yang berlaku saat ini dalam kebijakan terbaru adalah…",
      opsi: ["10%", "11%", "12%", "0,5%"],
      jawabanBenar: 2,
      pembahasan:
        "Tarif PPN terbaru adalah 12%, namun dalam praktik tertentu digunakan DPP nilai lain sehingga beban efektif tetap terkontrol.",
    },
    {
      id: 3,
      pertanyaan:
        "Jika harga jual suatu barang Rp1.200.000, maka DPP (11/12) adalah…",
      opsi: ["Rp1.200.000", "Rp1.100.000", "Rp1.000.000", "Rp1.080.000"],
      jawabanBenar: 1,
      pembahasan: "DPP = 11/12 × Rp1.200.000 = Rp1.100.000.",
    },
    {
      id: 4,
      pertanyaan:
        "Seorang PKP menjual barang seharga Rp1.200.000. Berapakah PPN yang harus dipungut?",
      opsi: ["Rp120.000", "Rp132.000", "Rp144.000", "Rp110.000"],
      jawabanBenar: 1,
      pembahasan:
        "PPN = 12% × DPP. DPP = 11/12 × Rp1.200.000 = Rp1.100.000. Maka PPN = 12% × Rp1.100.000 = Rp132.000.",
    },
    {
      id: 5,
      pertanyaan:
        "Total yang harus dibayar konsumen jika harga jual Rp1.200.000 (belum termasuk PPN) adalah…",
      opsi: ["Rp1.320.000", "Rp1.332.000", "Rp1.344.000", "Rp1.300.000"],
      jawabanBenar: 1,
      pembahasan:
        "Total = harga jual + PPN. PPN = Rp132.000, sehingga total = Rp1.200.000 + Rp132.000 = Rp1.332.000.",
    },
    {
      id: 6,
      pertanyaan:
        "Dengan skema DPP nilai lain (11/12) dan tarif 12%, secara efektif persentase PPN terhadap harga jual adalah…",
      opsi: ["10%", "11%", "12%", "9%"],
      jawabanBenar: 1,
      pembahasan:
        "Secara matematis, 12% × 11/12 = 11%. Jadi beban PPN efektif terhadap harga jual tetap sekitar 11%.",
    },
    {
      id: 7,
      pertanyaan:
        "Jika seorang pengusaha menjual barang Rp2.400.000, maka PPN yang dipungut adalah…",
      opsi: ["Rp240.000", "Rp264.000", "Rp288.000", "Rp220.000"],
      jawabanBenar: 1,
      pembahasan:
        "DPP = 11/12 × Rp2.400.000 = Rp2.200.000. PPN = 12% × Rp2.200.000 = Rp264.000.",
    },
    {
      id: 8,
      pertanyaan:
        "Seorang PKP ingin mengetahui jumlah DPP jika PPN yang dipungut sebesar Rp132.000. Berapakah DPP tersebut?",
      opsi: ["Rp1.000.000", "Rp1.100.000", "Rp1.200.000", "Rp1.320.000"],
      jawabanBenar: 1,
      pembahasan: "DPP = PPN ÷ 12%. Jadi Rp132.000 ÷ 12% = Rp1.100.000.",
    },
    {
      id: 9,
      pertanyaan:
        "Jika diketahui total pembayaran konsumen Rp1.332.000, maka harga jual sebelum PPN adalah…",
      opsi: ["Rp1.200.000", "Rp1.100.000", "Rp1.320.000", "Rp1.000.000"],
      jawabanBenar: 0,
      pembahasan:
        "Dari soal sebelumnya, total = harga jual + PPN. Dengan pola ini, harga jualnya adalah Rp1.200.000.",
    },
    {
      id: 10,
      pertanyaan:
        "Tujuan penggunaan DPP nilai lain (11/12) dalam kebijakan PPN 12% adalah…",
      opsi: [
        "Meningkatkan pajak secara signifikan",
        "Menurunkan tarif pajak",
        "Menjaga beban pajak tetap stabil secara efektif",
        "Menghapus kewajiban pajak",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Penggunaan DPP 11/12 bertujuan agar meskipun tarif naik menjadi 12%, beban efektif yang dirasakan tetap sekitar 11%, sehingga tidak terlalu memberatkan pelaku usaha dan konsumen.",
    },
  ],
};
