import { Materi } from "../../types/edukasi";

export const materiBab7: Materi = {
  id: "7",
  bab: "BAB VII",
  judul: "Analisis Laporan Keuangan",
  konten: [
    { type: "h2", text: "Apa Itu Analisis Laporan Keuangan?" },
    {
      type: "p",
      text: "Analisis laporan keuangan adalah kegiatan membandingkan angka-angka dalam laporan keuangan untuk mengetahui kemampuan perusahaan. Hasilnya bisa memberi tahu kita apakah usaha sedang sehat atau sedang bermasalah.",
    },
    {
      type: "p",
      text: "Dari analisis ini, kita bisa mengetahui empat hal:\n- Apakah perusahaan mampu membayar hutang tepat waktu?\n- Apakah perusahaan mampu melunasi semua hutang jika ditutup?\n- Apakah perusahaan mampu menghasilkan laba?\n- Apakah usaha bisa bertahan dalam jangka panjang?",
    },
    {
      type: "p",
      text: "Untuk menjawab pertanyaan-pertanyaan tersebut, kita menggunakan alat yang disebut analisis rasio.",
    },
    { type: "h2", text: "Apa Itu Analisis Rasio?" },
    {
      type: "p",
      text: "Analisis rasio adalah cara membandingkan satu pos dengan pos lain dalam laporan keuangan. Misalnya membandingkan hutang dengan modal, atau laba dengan penjualan. Hasilnya berupa angka rasio yang bisa menggambarkan kondisi keuangan perusahaan.",
    },
    {
      type: "p",
      text: "Tujuan utama analisis rasio ada tiga:\n1. Menilai likuiditas (kemampuan bayar hutang jangka pendek)\n2. Menilai solvabilitas (kemampuan bayar semua hutang)\n3. Menilai rentabilitas (kemampuan menghasilkan laba)",
    },
    { type: "h2", text: "Rasio Likuiditas" },
    { type: "subtitle", text: "Apa Itu Likuiditas?" },
    {
      type: "p",
      text: "Likuiditas adalah kemampuan perusahaan membayar hutang jangka pendek (jatuh tempo kurang dari 1 tahun).\nContoh hutang jangka pendek: hutang ke pemasok, hutang gaji, pinjaman bank jangka pendek.\n\n- Jika mampu membayar tepat waktu -> perusahaan disebut LIKUID\n- Jika tidak mampu -> disebut ILIKUID",
    },
    { type: "subtitle", text: "Tiga Jenis Rasio Likuiditas:" },
    {
      type: "p",
      text: "1. Current Ratio (Rasio Lancar)\n   Rasio paling dasar untuk mengukur likuiditas.\n   Rumus: Harta Lancar / Hutang Lancar\n   Standar: Semakin tinggi semakin baik. Standar aman 200% (2:1), artinya setiap Rp1 hutang tersedia Rp2 harta lancar.\n\n2. Quick Ratio (Rasio Cepat)\n   Lebih ketat dari current ratio karena persediaan TIDAK dihitung (dianggap sulit dicairkan).\n   Rumus: (Harta Lancar - Persediaan) / Hutang Lancar\n\n3. Cash Ratio (Rasio Kas)\n   Paling ketat. Hanya menghitung uang tunai yang benar-benar siap pakai.\n   Rumus: (Kas + Bank) / Hutang Lancar\n   Standar: Semakin tinggi semakin baik.",
    },
    {
      type: "p",
      text: "Contoh:\nPerusahaan A: harta lancar 100jt, persediaan 30jt, kas+bank 25jt, hutang lancar 40jt.\n- Current Ratio = 100/40 = 250% (baik)\n- Quick Ratio = (100-30)/40 = 175% (baik)\n- Cash Ratio = 25/40 = 62,5% (cukup)",
    },
    { type: "h2", text: "Rasio Solvabilitas" },
    { type: "subtitle", text: "Apa Itu Solvabilitas?" },
    {
      type: "p",
      text: "Solvabilitas adalah kemampuan perusahaan membayar semua hutang (baik jangka pendek maupun jangka panjang) jika perusahaan dilikuidasi (ditutup) saat itu juga.\n\n- Jika total harta > total hutang -> SOLVEN\n- Jika total hutang > total harta -> INSOLVEN (bangkrut)",
    },
    { type: "subtitle", text: "Dua Jenis Rasio Solvabilitas:" },
    {
      type: "p",
      text: "1. Debt to Asset Ratio (Rasio Hutang terhadap Harta)\n   Rumus: Total Hutang / Total Harta\n   Makna: Menunjukkan berapa persen harta yang dibiayai hutang.\n   Standar: Semakin kecil semakin baik. Idealnya < 50%.\n\n2. Debt to Equity Ratio (Rasio Hutang terhadap Modal)\n   Rumus: Total Hutang / Total Modal\n   Makna: Menunjukkan perbandingan hutang dengan modal sendiri.\n   Standar: Idealnya < 100% (hutang tidak boleh melebihi modal).",
    },
    {
      type: "p",
      text: "Contoh:\nPerusahaan B: total hutang 80jt, total harta 200jt, total modal 120jt.\n- Debt to Asset = 80/200 = 40% (baik)\n- Debt to Equity = 80/120 = 66,7% (baik)",
    },
    { type: "h2", text: "Rasio Rentabilitas" },
    { type: "subtitle", text: "Apa Itu Rentabilitas?" },
    {
      type: "p",
      text: "Rentabilitas adalah kemampuan perusahaan menghasilkan laba. Rasio ini mengukur seberapa efektif perusahaan menggunakan aset dan modal untuk mendapat keuntungan.",
    },
    { type: "subtitle", text: "Empat Jenis Rasio Rentabilitas:" },
    {
      type: "p",
      text: "1. Gross Profit Margin (Margin Laba Kotor)\n   Rumus: (Penjualan - HPP) / Penjualan\n   Makna: Menunjukkan laba kotor dari setiap rupiah penjualan.\n   Standar: Semakin tinggi semakin baik.\n\n2. Net Profit Margin (Margin Laba Bersih)\n   Rumus: Laba Bersih / Penjualan\n   Makna: Menunjukkan laba bersih setelah semua biaya.\n   Standar: Semakin tinggi semakin baik.\n\n3. Return on Assets (ROA)\n   Rumus: Laba Bersih / Total Harta\n   Makna: Mengukur efektivitas aset dalam menghasilkan laba.\n   Standar: Semakin tinggi semakin baik.\n\n4. Return on Equity (ROE)\n   Rumus: Laba Bersih / Total Modal\n   Makna: Mengukur efektivitas modal sendiri dalam menghasilkan laba.\n   Standar: Semakin tinggi semakin baik. Ini yang paling penting bagi pemilik usaha.",
    },
    {
      type: "p",
      text: "Contoh:\nPerusahaan C: penjualan 500jt, HPP 300jt, laba bersih 50jt, total harta 200jt, modal 120jt.\n- Gross Profit Margin = (500-300)/500 = 40%\n- Net Profit Margin = 50/500 = 10%\n- ROA = 50/200 = 25%\n- ROE = 50/120 = 41,7%",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan: "Apa yang dimaksud dengan likuiditas?",
      opsi: [
        "Kemampuan membayar hutang jangka panjang",
        "Kemampuan membayar hutang jangka pendek",
        "Kemampuan menghasilkan laba",
        "Kemampuan menjual aset tetap",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Likuiditas adalah kemampuan perusahaan membayar hutang jangka pendek (jatuh tempo < 1 tahun).",
    },
    {
      id: 2,
      pertanyaan: "Rumus current ratio adalah....",
      opsi: [
        "Hutang Lancar / Harta Lancar",
        "Harta Lancar / Hutang Lancar",
        "Total Hutang / Total Harta",
        "Laba Bersih / Total Modal",
      ],
      jawabanBenar: 1,
      pembahasan: "Current ratio = Harta Lancar dibagi Hutang Lancar.",
    },
    {
      id: 3,
      pertanyaan:
        "Rasio yang mengukur kemampuan perusahaan membayar semua hutang jika dilikuidasi disebut....",
      opsi: ["Likuiditas", "Rentabilitas", "Solvabilitas", "Profitabilitas"],
      jawabanBenar: 2,
      pembahasan:
        "Solvabilitas mengukur kemampuan membayar semua hutang (jangka pendek dan panjang).",
    },
    {
      id: 4,
      pertanyaan:
        "Perusahaan punya harta lancar 80jt, hutang lancar 40jt. Berapa current ratio?",
      opsi: ["50%", "100%", "150%", "200%"],
      jawabanBenar: 3,
      pembahasan: "80jt / 40jt = 2 = 200% (standar aman).",
    },
    {
      id: 5,
      pertanyaan:
        "Perusahaan punya total hutang 120jt, total modal 180jt. Berapa debt to equity ratio?",
      opsi: ["40%", "50%", "66,7%", "150%"],
      jawabanBenar: 2,
      pembahasan: "120jt / 180jt = 0,667 = 66,7%. Idealnya < 100%.",
    },
    {
      id: 6,
      pertanyaan:
        "Perusahaan punya penjualan 400jt, HPP 240jt. Berapa gross profit margin?",
      opsi: ["30%", "40%", "50%", "60%"],
      jawabanBenar: 1,
      pembahasan: "(400-240)/400 = 160/400 = 40%.",
    },
    {
      id: 7,
      pertanyaan:
        "Perusahaan punya: harta lancar 120jt, persediaan 50jt, hutang lancar 60jt. Berapa quick ratio?",
      opsi: ["100%", "117%", "120%", "200%"],
      jawabanBenar: 1,
      pembahasan: "(120-50)/60 = 70/60 = 1,167 = 117%.",
    },
    {
      id: 8,
      pertanyaan:
        "Perusahaan punya laba bersih 80jt, total harta 400jt, total modal 200jt. Berapa ROE?",
      opsi: ["20%", "30%", "40%", "50%"],
      jawabanBenar: 2,
      pembahasan: "ROE = Laba Bersih / Total Modal = 80/200 = 40%.",
    },
    {
      id: 9,
      pertanyaan:
        "Perusahaan punya: harta lancar 60jt, kas+bank 15jt, hutang lancar 50jt. Berapa cash ratio?",
      opsi: ["20%", "30%", "40%", "83%"],
      jawabanBenar: 1,
      pembahasan: "Cash ratio = (Kas + Bank) / Hutang Lancar = 15/50 = 30%.",
    },
    {
      id: 10,
      pertanyaan:
        "Perusahaan punya: laba bersih 100jt, penjualan 500jt, total harta 400jt. Berapa ROA dan Net Profit Margin?",
      opsi: [
        "ROA=20%, NPM=25%",
        "ROA=25%, NPM=20%",
        "ROA=20%, NPM=20%",
        "ROA=25%, NPM=25%",
      ],
      jawabanBenar: 1,
      pembahasan: "ROA = 100/400 = 25%. NPM = 100/500 = 20%.",
    },
  ],
};
