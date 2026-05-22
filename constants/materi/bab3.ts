import { Materi } from "../../types/edukasi";

export const materiBab3: Materi = {
  id: "3",
  bab: "BAB III",
  judul: "Aset dan Persediaan",
  konten: [
    { type: "h2", text: "Definisi Aset" },
    {
      type: "p",
      text: "Aset adalah semua kekayaan yang dimiliki oleh perusahaan.\nAset dibagi menjadi dua jenis utama:\n  1. Aset Lancar\n  2. Aset Tetap",
    },
    { type: "h2", text: "Aset Lancar" },
    {
      type: "p",
      text: 'Aset lancar adalah kekayaan perusahaan yang mudah dicairkan menjadi uang tunai dalam waktu kurang dari satu tahun. Aset ini digunakan untuk membiayai kegiatan operasional sehari-hari. Karena sifatnya yang cepat berputar, aset lancar sering disebut sebagai "darah"nya usaha. Jika aset lancar habis, usaha bisa berhenti berjalan.',
    },
    { type: "subtitle", text: "Ciri-ciri aset lancar:" },
    {
      type: "p",
      text: "1. Mudah diuangkan (likuid)\n2. Masa pakai kurang dari 1 tahun\n3. Digunakan untuk operasional harian\n4. Tidak mengalami penyusutan nilai\n(Versi lain ciri-ciri: Mudah diuangkan dalam waktu kurang dari 1 tahun / Dipakai untuk biaya operasional sehari-hari / Sering berputar (masuk dan keluar) / Tidak disusutkan nilainya)",
    },
    { type: "subtitle", text: "Jenis-Jenis Aset Lancar (Ada 7 jenis):" },
    {
      type: "p",
      text: "1. Kas\n   = Uang tunai yang ada di tangan atau di brankas.\n   Contoh: Uang di laci kasir, uang untuk belanja pasar.\n\n2. Kas di Bank\n   = Uang yang disimpan di rekening bank atas nama usaha.\n   Contoh: Saldo rekening bisnis, tabungan usaha.\n\n3. Piutang Usaha\n   = Tagihan kepada pelanggan yang belum membayar.\n   Contoh: Toko memberi kredit ke warung kecil. Pelanggan catering bayar bulan depan.\n\n4. Persediaan\n   = Barang dagangan yang masih tersedia di gudang atau toko.\n   Contoh: Stok beras, gula, minyak di toko sembako.\n\n5. Perlengkapan\n   = Barang habis pakai untuk operasional sehari-hari.\n   Contoh: Alat tulis, sabun cuci piring, kantong plastik, tisu.\n\n6. Sewa Dibayar Di Muka\n   = Sewa yang sudah dibayar tapi belum dinikmati.\n   Contoh: Bayar sewa ruko untuk 6 bulan di muka.\n\n7. Asuransi Dibayar Di Muka\n   = Premi asuransi yang sudah dibayar tapi masih dalam masa pertanggungan.",
    },
    { type: "h2", text: "Persediaan" },
    { type: "subtitle", text: "Apa Itu Persediaan?" },
    {
      type: "p",
      text: "Persediaan adalah barang atau bahan yang disimpan perusahaan untuk tujuan tertentu. Persediaan termasuk ke dalam kelompok aset lancar karena akan dijual atau dipakai habis dalam waktu kurang dari satu tahun.",
    },
    { type: "subtitle", text: "Tujuan Persediaan:" },
    {
      type: "p",
      text: "1. Digunakan dalam proses produksi\n2. Dijual kepada konsumen\n3. Mendukung operasional usaha",
    },
    { type: "subtitle", text: "Jenis-Jenis Persediaan:" },
    {
      type: "p",
      text: "1. Bahan Baku\n   = Komponen dasar untuk membuat barang jadi.\n   Contoh: Kain untuk konveksi, tepung untuk kue.\n\n2. Barang dalam Proses\n   = Barang setengah jadi yang masih dalam produksi.\n   Contoh: Baju yang belum dijahit lengkap, kue yang belum dioven.\n\n3. Barang Jadi\n   = Produk yang sudah selesai dan siap dijual.\n   Contoh: Sepatu jadi, kue jadi yang sudah dikemas.\n\n4. Barang MRO\n   = Barang pendukung operasional (Maintenance, Repair, Operations).\n   Contoh: Pelumas mesin, alat kebersihan, alat tulis.",
    },
    { type: "subtitle", text: "Metode Pencatatan Persediaan:" },
    {
      type: "p",
      text: "1. Metode Periodik (Fisik)\n   = Stok dihitung secara fisik di akhir bulan atau tahun.\n   Kelebihan : Sederhana, cocok untuk usaha kecil.\n   Kekurangan: Tidak tahu stok real-time.\n\n2. Metode Perpetual (Buku Pembantu)\n   = Setiap transaksi langsung dicatat. Stok selalu update.\n   Kelebihan : Akurat, HPP bisa diketahui kapan saja.\n   Kekurangan: Butuh sistem yang canggih.",
    },
    {
      type: "subtitle",
      text: "Metode Perhitungan Nilai Persediaan (Ada 3 metode):",
    },
    {
      type: "p",
      text: "1. FIFO (First In First Out)\n   - Masuk pertama, keluar pertama.\n   - Persediaan akhir dinilai dengan harga terakhir.\n   - Cocok untuk: Barang kadaluarsa (makanan, minuman, obat).\n   Contoh:\n     Beli 10 kotak harga 10.000/pcs (tanggal 1)\n     Beli 10 kotak harga 12.000/pcs (tanggal 10)\n     Jual 10 kotak -> yang dijual dari tanggal 1 (harga 10.000)\n     Persediaan akhir = 10 barang dengan harga 12.000/pcs\n\n2. LIFO (Last In First Out)\n   - Masuk terakhir, keluar pertama.\n   - Persediaan akhir dinilai dengan harga pertama.\n   - Catatan: LIFO tidak diizinkan di Indonesia (PSAK). Hanya untuk pengetahuan.\n   Contoh:\n     Beli 10 kotak harga 10.000/pcs (tanggal 1)\n     Beli 10 kotak harga 12.000/pcs (tanggal 10)\n     Jual 10 kotak -> yang dijual dari tanggal 10 (harga 12.000)\n     Persediaan akhir = 10 kotak harga 10.000/pcs\n\n3. Rata-Rata (Average)\n   - Harga dihitung dari rata-rata semua harga.\n   - Rumus: Total biaya dibagi total unit.\n   - Cocok untuk: Barang dengan harga stabil dan sejenis.\n   Contoh:\n     Beli 10 kotak harga 10.000/pcs = 100.000\n     Beli 10 kotak harga 12.000/pcs = 120.000\n     Total biaya = 220.000\n     Total unit  = 20\n     Rata-rata   = 220.000 / 20 = 11.000 per kotak",
    },
    { type: "h2", text: "Aset Tetap" },
    { type: "subtitle", text: "Apa Itu Aset Tetap?" },
    {
      type: "p",
      text: "Aset tetap adalah kekayaan perusahaan yang dipakai untuk kegiatan usaha (bukan untuk dijual), memiliki umur pakai lebih dari satu tahun, dan nilainya cukup besar atau material. Berbeda dengan aset lancar yang cepat berputar, aset tetap bersifat permanen dan digunakan dalam jangka panjang.\nContoh: Tanah, Bangunan, Mesin, Kendaraan.",
    },
    { type: "subtitle", text: "Jenis Aset Tetap:" },
    {
      type: "p",
      text: "1. Aset Tetap Berwujud\n   = Aset tetap yang memiliki bentuk fisik. Jenis yang paling sering dijumpai.\n   Contoh: Tanah, bangunan, mesin, mobil, gerobak dagang, dan etalase.\n\n2. Aset Tetap Tidak Berwujud\n   = Aset tetap yang memiliki nilai ekonomi tetapi tidak memiliki bentuk fisik. Berupa hak-hak tertentu yang dimiliki perusahaan dalam jangka panjang.\n   Contoh: Hak paten atas resep masakan rahasia, hak cipta atas desain produk, atau merek dagang yang sudah didaftarkan.",
    },
    { type: "subtitle", text: "Harga Perolehan Aset Tetap:" },
    {
      type: "p",
      text: "Harga perolehan = semua biaya hingga aset siap pakai.\nRumus: Harga Perolehan = Harga Beli + Biaya Angkut + Biaya Pasang + Biaya Lain\nContoh:\n  Beli mesin    = 10.000.000\n  Ongkos kirim  =    500.000\n  Biaya pasang  =    300.000\n  Harga perolehan = 10.800.000",
    },
    {
      type: "subtitle",
      text: "Biaya Selama Pemakaian Aset (2 cara mencatat):",
    },
    {
      type: "p",
      text: "1. Pengeluaran Modal (Capital Expenditures)\n   - Dicatat sebagai penambah nilai aset (bukan beban).\n   - Dilakukan jika:\n       * Memperpanjang umur aset\n       * Menambah nilai aset\n       * Meningkatkan kapasitas produksi\n   - Contoh: Ganti mesin baru, renovasi bangunan.\n\n2. Pengeluaran Pendapatan (Revenue Expenditures)\n   - Dicatat sebagai beban di periode tersebut.\n   - Dilakukan jika:\n       * Manfaat hanya untuk periode berjalan\n       * Jumlah biaya kecil\n   - Contoh: Ganti oli, service ringan, ganti ban.",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan: "Berikut ini yang termasuk aset lancar adalah....",
      opsi: [
        "Tanah dan bangunan",
        "Mesin jahit dan mobil",
        "Kas dan perlengkapan",
        "Hak paten dan merek",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Kas dan perlengkapan mudah dicairkan dalam waktu kurang dari 1 tahun.",
    },
    {
      id: 2,
      pertanyaan: "Ciri-ciri aset lancar adalah sebagai berikut, KECUALI....",
      opsi: [
        "Mudah diuangkan",
        "Masa pakai lebih dari 1 tahun",
        "Digunakan untuk operasional harian",
        "Tidak mengalami penyusutan",
      ],
      jawabanBenar: 1,
      pembahasan: "Aset lancar masa pakainya kurang dari 1 tahun, bukan lebih.",
    },
    {
      id: 3,
      pertanyaan: "Contoh aset tetap tidak berwujud adalah....",
      opsi: [
        "Gerobak dagang",
        "Etalase kaca",
        "Motor operasional",
        "Hak paten resep masakan",
      ],
      jawabanBenar: 3,
      pembahasan:
        "Hak paten tidak punya bentuk fisik tetapi memiliki nilai ekonomi.",
    },
    {
      id: 4,
      pertanyaan:
        "Warung makan punya: uang kas 2jt, bank 8jt, stok telur 3jt, piutang 1jt, kompor gas 4jt. Berapa total aset lancar?",
      opsi: ["10jt", "12jt", "14jt", "18jt"],
      jawabanBenar: 2,
      pembahasan:
        "Kas 2 + bank 8 + stok 3 + piutang 1 = 14jt. Kompor adalah aset tetap.",
    },
    {
      id: 5,
      pertanyaan:
        "Konveksi beli mesin obras 20jt. Ongkos kirim 1jt. Biaya pasang 500rb. Berapa harga perolehan mesin?",
      opsi: ["20jt", "20,5jt", "21jt", "21,5jt"],
      jawabanBenar: 3,
      pembahasan:
        "20 + 1 + 0,5 = 21,5jt. Semua biaya sampai siap pakai dimasukkan.",
    },
    {
      id: 6,
      pertanyaan:
        "Manakah yang termasuk pengeluaran pendapatan (revenue expenditure)?",
      opsi: [
        "Membeli mesin baru",
        "Renovasi atap toko",
        "Ganti oli motor operasional",
        "Memasang pendingin ruangan baru",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Ganti oli adalah perawatan rutin yang manfaatnya hanya untuk periode berjalan.",
    },
    {
      id: 7,
      pertanyaan:
        "Toko buku beli 50 novel @50rb (minggu 1), 50 novel @55rb (minggu 3). Toko jual 70 novel dengan metode FIFO. Berapa nilai persediaan akhir?",
      opsi: ["1.500.000", "1.550.000", "1.650.000", "2.750.000"],
      jawabanBenar: 2,
      pembahasan:
        "Terjual 70 = 50 (batch 1) + 20 (batch 2).\nSisa batch 2 = 30 x 55.000 = 1.650.000.",
    },
    {
      id: 8,
      pertanyaan:
        "Toko elektronik beli 30 kipas @200rb (awal bulan), 30 kipas @220rb (akhir bulan). Terjual 45 kipas dengan metode LIFO. Berapa nilai persediaan akhir?",
      opsi: ["3.000.000", "3.300.000", "6.000.000", "6.600.000"],
      jawabanBenar: 0,
      pembahasan:
        "LIFO: jual 45 = 30 batch 2 (220rb) + 15 batch 1 (200rb).\nSisa batch 1 = 15 x 200.000 = 3.000.000.",
    },
    {
      id: 9,
      pertanyaan:
        "Grosir sembako beli 100 kg gula @12rb (minggu 1), 150 kg gula @13rb (minggu 2), 50 kg gula @14rb (minggu 3). Hitung harga rata-rata per kg!",
      opsi: ["12.500", "12.833", "13.000", "13.167"],
      jawabanBenar: 1,
      pembahasan:
        "Total biaya = (100x12.000) + (150x13.000) + (50x14.000) = 1.200.000 + 1.950.000 + 700.000 = 3.850.000\nTotal unit = 300 kg.\nRata-rata  = 3.850.000 / 300 = 12.833 per kg.",
    },
    {
      id: 10,
      pertanyaan:
        "UMKM keripik punya data: kas 4jt, bank 6jt, piutang 3jt, stok keripik 7jt, mesin pengemas 15jt, motor 10jt, hutang usaha 5jt. Berapa total aset perusahaan?",
      opsi: ["25jt", "35jt", "40jt", "45jt"],
      jawabanBenar: 3,
      pembahasan:
        "Aset lancar = 4 + 6 + 3 + 7 = 20jt.\nAset tetap  = 15 + 10 = 25jt.\nTotal aset  = 45jt.\n(Hutang tidak mengurangi aset.)",
    },
  ],
};
