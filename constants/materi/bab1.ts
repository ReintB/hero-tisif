import { Materi } from "../../types/edukasi";

export const materiBab1: Materi = {
  id: "1",
  bab: "BAB I",
  judul: "Pengantar Akuntansi",
  konten: [
    { type: "h2", text: "Definisi Akuntansi" },
    {
      type: "p",
      text: "Akuntansi adalah sistem informasi yang menyediakan laporan untuk para pemangku kepentingan mengenai aktivitas ekonomi dan kondisi perusahaan.",
    },
    {
      type: "highlight",
      text: "Akuntansi sering disebut sebagai Bahasa Bisnis. Sederhananya, cara kita mencatat uang masuk dan keluar, agar dari pencatatan itu kita dapat mengetahui laba atau rugi perusahaan. Akuntansi disebut bahasa bisnis karena yang mengetahui dan memahami istilah akuntansi hanya mereka yang mempelajari informasi mengenai akuntansi.",
    },
    { type: "subtitle", text: "Kenapa UMKM perlu Akuntansi?" },
    {
      type: "p",
      text: '- Mengetahui Laba atau Rugi perusahaan, jangan sampai setiap hari penjualan ramai tapi di akhir bulan bingung uangnya ke mana.\n- Pengambilan Keputusan, seperti "Harus beli stock lagi ga ya? Berapa yang harus kita produksi di periode selanjutnya ya?"\n- Ketika ingin meminjam modal kepada kreditur.\n- Menghitung dan melaporkan pajak.',
    },
    { type: "h2", text: "Pihak-Pihak Pengguna Informasi Akuntansi" },
    {
      type: "p",
      text: "- Internal: Manajemen, pemilik usaha, karyawan, dll.\n- Eksternal: Investor, kreditur atau pemberi pinjaman, dll.",
    },
    { type: "h2", text: "Persamaan Akuntansi" },
    {
      type: "p",
      text: "Sumber daya yang dimiliki atau dikendalikan perusahaan disebut aset (assets). Contoh aset meliputi kas, tanah, gedung, dan peralatan. Hak atau klaim atas aset dibagi berdasarkan dua jenis pemilik:\n(1) Hak kreditur: mencerminkan utang perusahaan, disebut liabilitas (liabilities)\n(2) Hak pemilik: disebut Ekuitas (equity)",
    },
    {
      type: "formula",
      text: "Aset = Liabilitas + Ekuitas Pemilik\nATAU\nAset - Liabilitas = Ekuitas Pemilik",
    },
    { type: "h2", text: "Karakteristik Informasi Keuangan" },
    {
      type: "p",
      text: "Informasi yang Relevan (relevant): memiliki pengaruh yang besar dalam proses pengambilan keputusan. Relevan mencakup:\n* Dapat dibandingkan (comparability): pelaporan yang konsisten sehingga pengguna dapat mengidentifikasi persamaan dan perbedaan antara pos-pos akun yang dilaporkan.\n* Dapat diverifikasi (verifiability): memungkinkan pengguna sependapat atas makna dari pos-pos akun yang dilaporkan.\n* Tepat waktu (Timeliness): mewajibkan pendistribusian laporan keuangan secara tepat waktu untuk memengaruhi keputusan pengguna.\n* Dapat dipahami (understandability): mewajibkan laporan keuangan disajikan dengan jelas dan ringkas yang memfasilitasi pengguna menginterpretasikan dan menganalisisnya.",
    },
    {
      type: "p",
      text: "Penyajian yang jujur (faithful representation): bermakna bahwa informasi mencerminkan aktivitas atau kondisi ekonomi secara akurat.",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan: 'Mengapa akuntansi sering disebut sebagai "bahasa bisnis"?',
      opsi: [
        "Karena semua orang pasti bisa memahaminya tanpa belajar",
        "Karena hanya digunakan oleh perusahaan multinasional",
        "Karena akuntansi menggunakan bahasa asing dalam pencatatannya",
        "Karena hanya mereka yang mempelajari akuntansi yang memahami istilah-istilah di dalamnya",
      ],
      jawabanBenar: 3,
      pembahasan:
        "Akuntansi disebut bahasa bisnis karena istilah-istilah seperti aset, liabilitas, ekuitas, laba, rugi, dll hanya dipahami oleh orang yang mempelajari akuntansi. Ini seperti bahasa khusus dalam dunia bisnis.",
    },
    {
      id: 2,
      pertanyaan:
        "Pak Budi memiliki warung sembako. Setiap hari warungnya ramai pembeli, tetapi di akhir bulan ia bingung karena uangnya habis padahal merasa jualannya banyak. Manfaat akuntansi manakah yang paling relevan dengan masalah Pak Budi?",
      opsi: [
        "Untuk pengajuan pinjaman ke bank",
        "Untuk menghitung dan melapor pajak",
        "Untuk mengetahui laba atau rugi usaha",
        "Untuk menentukan harga jual ke kompetitor",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Masalah Pak Budi adalah ketidakmampuan mengetahui apakah usahanya benar-benar untung atau rugi. Akuntansi membantunya mencatat pemasukan dan pengeluaran sehingga bisa menghitung laba/rugi dengan tepat.",
    },
    {
      id: 3,
      pertanyaan:
        "Bu Ani ingin meminjam modal ke bank untuk memperluas usaha kateringnya. Pihak bank meminta dokumen laporan keuangan. Manfaat akuntansi apakah yang diterapkan Bu Ani?",
      opsi: [
        "Mengetahui laba rugi usaha",
        "Pengambilan keputusan produksi",
        "Menghitung dan melapor pajak",
        "Sebagai syarat mendapatkan pinjaman dari kreditur",
      ],
      jawabanBenar: 3,
      pembahasan:
        "Bank sebagai kreditur membutuhkan informasi keuangan calon debiturnya untuk menilai kemampuan membayar pinjaman. Laporan keuangan menjadi salah satu syarat pengajuan kredit.",
    },
    {
      id: 4,
      pertanyaan:
        "Berikut ini yang termasuk pihak INTERNAL pengguna informasi akuntansi adalah...",
      opsi: [
        "Investor",
        "Manajer perusahaan",
        "Bank (kreditur)",
        "Kantor Pajak",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Pihak internal adalah orang-orang di dalam perusahaan itu sendiri, seperti manajer, pemilik, dan karyawan. Investor, bank, dan kantor pajak termasuk pihak eksternal.",
    },
    {
      id: 5,
      pertanyaan: "Rumus persamaan dasar akuntansi yang benar adalah...",
      opsi: [
        "Aset = Liabilitas - Ekuitas",
        "Aset + Liabilitas = Ekuitas",
        "Aset = Liabilitas + Ekuitas",
        "Aset + Ekuitas = Liabilitas",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Persamaan dasar akuntansi adalah Aset = Liabilitas + Ekuitas. Artinya, semua harta (aset) yang dimiliki perusahaan berasal dari utang (liabilitas) atau modal sendiri (ekuitas).",
    },
    {
      id: 6,
      pertanyaan:
        "Warung Mba Sari memiliki kas Rp 5.000.000, stok barang dagangan Rp 3.000.000, dan peralatan Rp 2.000.000. Warung tersebut juga memiliki utang ke supplier Rp 4.000.000. Berapakah ekuitas pemilik warung Mba Sari?",
      opsi: ["Rp 14.000.000", "Rp 10.000.000", "Rp 6.000.000", "Rp 4.000.000"],
      jawabanBenar: 2,
      pembahasan:
        "Total Aset = Kas (5jt) + Stok (3jt) + Peralatan (2jt) = Rp 10.000.000\nLiabilitas = Rp 4.000.000\nEkuitas = Aset - Liabilitas = 10.000.000 - 4.000.000 = Rp 6.000.000",
    },
    {
      id: 7,
      pertanyaan:
        '"Laporan keuangan harus disajikan secara jelas dan ringkas sehingga mudah dipahami oleh penggunanya." Pernyataan ini sesuai dengan karakteristik informasi keuangan yaitu...',
      opsi: [
        "Relevan",
        "Tepat waktu",
        "Dapat dipahami (understandability)",
        "Dapat dibandingkan",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Karakteristik dapat dipahami (understandability) mengharuskan laporan keuangan disusun dengan jelas dan ringkas agar pengguna bisa menginterpretasikan dan menganalisisnya dengan mudah.",
    },
    {
      id: 8,
      pertanyaan:
        "Sebuah laporan keuangan diterbitkan setahun setelah periode berakhir, sehingga tidak bisa digunakan untuk mengambil keputusan saat dibutuhkan. Karakteristik informasi keuangan manakah yang dilanggar?",
      opsi: [
        "Relevan",
        "Tepat waktu (timeliness)",
        "Dapat diverifikasi",
        "Penyajian jujur",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Tepat waktu (timeliness) mengharuskan laporan keuangan didistribusikan tepat waktu agar bisa memengaruhi keputusan pengguna. Jika terlambat, informasinya kehilangan nilai gunanya.",
    },
    {
      id: 9,
      pertanyaan:
        "Pemilik usaha ingin mengetahui apakah lebih menguntungkan membeli bahan baku dalam jumlah besar atau sedikit-sedikit. Informasi akuntansi digunakan untuk...",
      opsi: [
        "Menghitung pajak",
        "Pengambilan keputusan",
        "Syarat pinjaman",
        "Menarik investor",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Contoh ini menunjukkan penggunaan informasi akuntansi untuk pengambilan keputusan bisnis, yaitu menentukan kebijakan pembelian bahan baku yang paling menguntungkan.",
    },
    {
      id: 10,
      pertanyaan:
        '"Informasi keuangan harus mencerminkan kondisi ekonomi perusahaan secara akurat, apa adanya, tanpa direkayasa." Pernyataan ini menggambarkan karakteristik...',
      opsi: [
        "Dapat diverifikasi",
        "Penyajian yang jujur (faithful representation)",
        "Dapat dibandingkan",
        "Relevan",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Penyajian yang jujur (faithful representation) berarti informasi yang disajikan harus akurat dan mencerminkan kondisi ekonomi yang sebenarnya, bukan hasil rekayasa.",
    },
  ],
};
