import { Materi } from "../../types/edukasi";

export const materiBab5: Materi = {
  id: "5",
  bab: "BAB V",
  judul: "Piutang dan Utang",
  konten: [
    { type: "h2", text: "Definisi" },
    {
      type: "p",
      text: "Hutang atau Utang (menurut sudut pandang akuntansi) adalah uang tunai dan nontunai atau barang yang dipinjam dan merupakan hak milik pihak lain, di mana peminjam memiliki kewajiban mengembalikan.",
    },
    {
      type: "p",
      text: "Hutang secara akuntansi sering dipandang sebagai debitur atau disebut pinjaman modal. Hutang berada di tempat yang dipandang negatif karena berupa kredit dan berupa uang pasiva. Uang pasiva yakni uang yang tidak bisa menghasilkan. Namun, akan berbeda jika uang tersebut adalah pinjaman modal untuk usaha, maka uang tersebut akan menghasilkan.",
    },
    {
      type: "p",
      text: "Piutang (menurut pandangan akuntansi) adalah sebuah pemberian pinjaman berupa uang tunai atau nontunai kepada orang lain atau perusahaan. Piutang lebih cenderung pada hal yang positif. Piutang berupa:\n- Pinjaman yang kita berikan kepada orang lain atau perusahaan\n- Tagihan yang belum dilunasi\n- Gaji yang masih tertunda pemberiannya",
    },
    {
      type: "highlight",
      text: "Piutang juga bisa dikatakan sebagai harta tersembunyi sebuah perusahaan yang tergolong uang aktiva, yaitu harta lancar yang aktif namun ada pada orang lain.",
    },
    { type: "h2", text: "Perbedaan Rinci Hutang dan Piutang dalam Akuntansi" },
    { type: "subtitle", text: "1. Perbedaan Nilai" },
    {
      type: "p",
      text: "Nilai yang dimaksud bukan nilai uang tunai/nontunai yang dipinjam, melainkan nilai positif dan negatif dari keduanya.\n\nHutang:\n- Cenderung bernilai negatif karena dikaitkan dengan uang yang pasif.\n- Orang yang berhutang cenderung tidak produktif.\n- NAMUN, jika hutang digunakan sebagai modal bisnis/usaha, nilainya menjadi positif dan menjadi uang aktif.\n\nPiutang:\n- Cenderung bernilai lebih positif.\n- Berupa dana yang dipinjamkan karena kerjasama atau gaji yang belum dibayar.\n- Merupakan harta tersembunyi perusahaan yang tergolong uang aktiva.\n- Merupakan harta lancar yang aktif namun ada pada orang lain.",
    },
    { type: "subtitle", text: "2. Perbedaan Aturan Yang Berlaku" },
    {
      type: "p",
      text: "Piutang:\n- Memiliki aturan yang lebih kuat/ketat dibandingkan hutang biasa.\n- Umumnya berlaku di kalangan bisnis besar seperti perusahaan dan sejenisnya.\n- Seseorang tidak bisa sembarangan mendapatkan piutang; harus memenuhi persyaratan khusus yang ditetapkan pemberi piutang.\n- Harus ada kesepakatan kedua belah pihak mengenai persyaratannya.\n- Tujuan persyaratan: untuk memudahkan tenggat waktu pembayaran dan menghitung seberapa banyak piutang yang diberikan.\n- Piutang juga memiliki suku bunga yang harus dibayar.\n\nHutang:\n- Merupakan kebalikan dari piutang dalam hal aturan: lebih ringan.\n- Umumnya tidak membutuhkan persyaratan yang berbelit.\n- Hutang hanya membutuhkan sebuah jaminan sebagai syaratnya.\n- Jaminan dijadikan sebagai pengikat agar bisa dipertanggungjawabkan.\n- Contoh: pinjaman modal untuk bisnis bisa dibayar setelah mendapatkan laba, dan jaminan akan kembali pada peminjam.",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan:
        "Dalam kegiatan usaha sehari-hari, sering terjadi transaksi di mana perusahaan menerima barang atau uang dari pihak lain dengan kewajiban untuk mengembalikannya di kemudian hari sesuai kesepakatan. Berdasarkan sudut pandang akuntansi, transaksi tersebut dikategorikan sebagai...",
      opsi: [
        "Aset perusahaan",
        "Utang (liabilitas)",
        "Pendapatan usaha",
        "Modal pemilik",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Utang adalah kewajiban perusahaan untuk mengembalikan uang atau barang yang dipinjam dari pihak lain.",
    },
    {
      id: 2,
      pertanyaan:
        "Suatu perusahaan memberikan fasilitas pembayaran kepada pelanggan dengan cara memperbolehkan pembayaran dilakukan beberapa waktu setelah barang diserahkan. Dalam kondisi ini, perusahaan mencatat adanya klaim terhadap pelanggan tersebut. Dalam akuntansi, klaim tersebut disebut sebagai...",
      opsi: ["Beban usaha", "Utang usaha", "Piutang", "Modal"],
      jawabanBenar: 2,
      pembahasan:
        "Piutang adalah hak perusahaan untuk menerima pembayaran dari pihak lain di masa depan.",
    },
    {
      id: 3,
      pertanyaan:
        'Perusahaan "Maju Jaya" menjual produk secara kredit kepada pelanggannya sebesar Rp2.000.000 dengan kesepakatan pembayaran dilakukan satu bulan kemudian. Transaksi tersebut akan dicatat sebagai...',
      opsi: [
        "Penambahan utang",
        "Penambahan kas",
        "Penambahan beban",
        "Penambahan piutang",
      ],
      jawabanBenar: 3,
      pembahasan:
        "Karena pembayaran belum diterima, maka dicatat sebagai piutang.",
    },
    {
      id: 4,
      pertanyaan:
        "Dalam praktik akuntansi, utang sering kali dipandang memiliki nilai yang cenderung negatif. Hal ini bukan semata-mata karena jumlahnya, tetapi lebih kepada sifatnya dalam laporan keuangan. Alasan utama mengapa utang dianggap memiliki nilai negatif adalah karena...",
      opsi: [
        "Tidak boleh digunakan dalam bisnis",
        "Selalu merugikan perusahaan",
        "Termasuk dalam kategori uang pasiva yang merupakan kewajiban",
        "Tidak dapat dihitung secara pasti",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Utang merupakan kewajiban (liabilitas) yang harus dibayar sehingga bersifat pasiva.",
    },
    {
      id: 5,
      pertanyaan:
        "Meskipun utang sering dianggap negatif, dalam kondisi tertentu utang justru dapat memberikan dampak positif bagi perusahaan. Situasi yang paling tepat menggambarkan kondisi tersebut adalah...",
      opsi: [
        "Utang digunakan untuk konsumsi pribadi",
        "Utang tidak dibayar dalam jangka panjang",
        "Utang digunakan sebagai tambahan modal usaha untuk menghasilkan laba",
        "Utang digunakan untuk membayar utang lain",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Utang bisa menjadi positif jika digunakan secara produktif untuk menghasilkan keuntungan.",
    },
    {
      id: 6,
      pertanyaan:
        'Piutang dalam akuntansi sering disebut sebagai "aset yang tidak terlihat secara langsung". Hal ini disebabkan karena...',
      opsi: [
        "Berupa hak perusahaan yang masih berada di pihak lain",
        "Tidak memiliki nilai ekonomi",
        "Tidak dicatat dalam laporan keuangan",
        "Tidak bisa ditagih",
      ],
      jawabanBenar: 0,
      pembahasan:
        "Piutang adalah aset karena memiliki nilai, tetapi uangnya masih berada di pelanggan.",
    },
    {
      id: 7,
      pertanyaan:
        "Dalam pemberian piutang, perusahaan biasanya menetapkan syarat-syarat tertentu seperti batas waktu pembayaran dan jumlah maksimal kredit. Tujuan utama dari adanya persyaratan tersebut adalah...",
      opsi: [
        "Mempersulit pelanggan",
        "Mengontrol risiko dan memastikan piutang dapat ditagih",
        "Mengurangi penjualan",
        "Menghindari pencatatan akuntansi",
      ],
      jawabanBenar: 1,
      pembahasan: "Syarat diberikan untuk menghindari risiko gagal bayar.",
    },
    {
      id: 8,
      pertanyaan:
        "Perbedaan mendasar antara utang dan piutang dalam laporan keuangan dapat dilihat dari posisi dan dampaknya terhadap kondisi keuangan perusahaan. Pernyataan yang paling tepat terkait perbedaan tersebut adalah...",
      opsi: [
        "Utang termasuk aset, sedangkan piutang termasuk kewajiban",
        "Utang dan piutang sama-sama aset",
        "Utang merupakan kewajiban, sedangkan piutang merupakan aset",
        "Utang dan piutang tidak berpengaruh pada laporan keuangan",
      ],
      jawabanBenar: 2,
      pembahasan: "Utang = kewajiban, Piutang = aset.",
    },
    {
      id: 9,
      pertanyaan:
        "Sebuah perusahaan memiliki jumlah piutang yang cukup besar, namun mengalami kesulitan dalam memenuhi kewajiban jangka pendeknya karena kas yang tersedia sangat terbatas. Kondisi ini menunjukkan bahwa...",
      opsi: [
        "Perusahaan memiliki keuntungan besar",
        "Perusahaan tidak memiliki pelanggan",
        "Perusahaan tidak memiliki utang",
        "Perusahaan memiliki banyak hak tetapi belum direalisasikan menjadi kas",
      ],
      jawabanBenar: 3,
      pembahasan: "Piutang besar tidak selalu berarti kas tersedia.",
    },
    {
      id: 10,
      pertanyaan:
        "Suatu perusahaan memberikan piutang kepada banyak pelanggan tanpa melakukan analisis kelayakan kredit dan tanpa menetapkan syarat pembayaran yang jelas. Dalam jangka panjang, kondisi ini berpotensi menimbulkan risiko...",
      opsi: [
        "Peningkatan laba yang signifikan",
        "Bertambahnya kas secara cepat",
        "Meningkatnya piutang tak tertagih (piutang macet)",
        "Berkurangnya jumlah pelanggan",
      ],
      jawabanBenar: 2,
      pembahasan: "Tanpa kontrol, piutang berisiko tidak dibayar.",
    },
  ],
};
