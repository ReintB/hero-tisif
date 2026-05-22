export interface CaseItem {
  id: number;
  title: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const CASE_SIMULATIONS: CaseItem[] = [
  {
    id: 1,
    title: "Menghitung HPP Warung Soto",
    question:
      "Bu Ratna memiliki warung Soto Ayam. Dalam satu hari, ia bisa menjual 50 porsi soto. Berikut rincian biaya untuk produksi 50 porsi:\n\nBahan:\n- Daging ayam: Rp120.000\n- Bumbu halus: Rp25.000\n- Mie soun: Rp100.000\n- Telur: Rp125.000\n- Gas LPG 3kg: Rp20.000\n- Kemasan + sendok: Rp75.000\n\nBiaya tetap per bulan (30 hari):\n- Sewa tempat: Rp500.000\n- Gaji karyawan: Rp1.200.000\n\nPertanyaan:\nBerapakah Harga Pokok Produksi (HPP) per porsi soto Bu Ratna?",
    options: ["Rp10.433", "Rp12.300", "Rp14.100", "Rp16.700"],
    correctAnswerIndex: 0,
    explanation:
      "Langkah 1: Hitung biaya variabel per hari (50 porsi)\nAyam: 2 kg × Rp60.000 = Rp120.000\nBumbu: 1 paket × Rp25.000 = Rp25.000\nSoun: 50 × Rp2.000 = Rp100.000\nTelur: 50 × Rp2.500 = Rp125.000\nGas: 1 tabung × Rp20.000 = Rp20.000\nKemasan: 50 × Rp1.500 = Rp75.000\nTotal biaya variabel per hari = 120.000 + 25.000 + 100.000 + 125.000 + 20.000 + 75.000 = Rp465.000\n\nLangkah 2: Hitung biaya tetap per hari\nSewa per hari = Rp500.000 ÷ 30 = Rp16.667\nGaji per hari = Rp1.200.000 ÷ 30 = Rp40.000\nTotal biaya tetap per hari = 16.667 + 40.000 = Rp56.667\n\nLangkah 3: Hitung total biaya per hari\nTotal biaya = Biaya variabel + Biaya tetap\n= Rp465.000 + Rp56.667 = Rp521.667\n\nLangkah 4: Hitung HPP per porsi\nHPP per porsi = Total biaya per hari ÷ Jumlah porsi per hari\n= Rp521.667 ÷ 50 = Rp10.433,34\nDibulatkan menjadi Rp10.433\n\n💡 Insight untuk UMKM:\nBanyak pemilik warung hanya menghitung biaya bahan baku dan lupa memasukkan biaya sewa dan gaji karyawan ke dalam HPP. Akibatnya, harga jual yang ditetapkan terlalu murah dan usaha merugi dalam jangka panjang. HPP yang benar harus mencakup SEMUA biaya yang dikeluarkan untuk memproduksi satu unit produk, baik biaya variabel maupun biaya tetap.",
  },
  {
    id: 2,
    title: "Menentukan Harga Jual",
    question:
      "Nisa membuat brownies coklat. HPP per kotak brownies = Rp22.000. Ia ingin menjual:\n- Langsung ke tetangga: margin 30%\n- Dititipkan ke kafe: kafe mengambil komisi 25% dari harga jual, dan ada biaya kemasan premium tambahan Rp3.000 per kotak\n\nPertanyaan:\nBerapa harga jual yang harus dipasang Nisa untuk penjualan di kafe agar ia tetap mendapat keuntungan bersih Rp8.000 per kotak setelah dipotong komisi dan biaya kemasan tambahan?",
    options: ["Rp38.000", "Rp40.000", "Rp44.000", "Rp48.000"],
    correctAnswerIndex: 2,
    explanation:
      "Misalkan harga jual = P\n\nKomponen biaya dan target laba:\n- HPP = Rp22.000\n- Biaya kemasan tambahan = Rp3.000\n- Komisi kafe = 25% × P = 0,25P\n- Target laba bersih = Rp8.000\n\nPersamaan:\nHPP + Biaya kemasan + Komisi + Laba = Harga Jual\n22.000 + 3.000 + 0,25P + 8.000 = P\n33.000 + 0,25P = P\n33.000 = P - 0,25P\n33.000 = 0,75P\nP = 33.000 ÷ 0,75\nP = 44.000\n\nVerifikasi:\nHarga jual = Rp44.000\nKomisi 25% = Rp44.000 × 0,25 = Rp11.000\nHPP + kemasan = Rp22.000 + Rp3.000 = Rp25.000\nLaba bersih = 44.000 - 11.000 - 25.000 = Rp8.000 ✅\n\n💡 Insight untuk UMKM:\nKetika menjual melalui pihak ketiga (kafe, marketplace, reseller), komisi BUKAN dipotong dari laba Anda. Komisi HARUS ditambahkan ke dalam harga jual. Kesalahan umum adalah menetapkan harga seperti penjualan langsung, lalu komisi membuat usaha menjadi rugi.",
  },
  {
    id: 3,
    title: "Menghitung Laba Rugi Laundry",
    question:
      'Laundry "Super Kilat" punya data bulan Januari:\n\nKomponen - Jumlah\n- Pendapatan jasa laundry: Rp12.000.000\n- Biaya deterjen & pewangi: Rp2.500.000\n- Biaya listrik & air: Rp1.800.000\n- Gaji 2 karyawan: Rp3.000.000\n- Sewa tempat: Rp1.500.000\n- Biaya iklan online: Rp500.000\n- Perbaikan mesin cuci: Rp700.000\n\nPertanyaan:\nBerapa Laba Bersih laundry tersebut di bulan Januari?',
    options: ["Rp1.000.000", "Rp2.000.000", "Rp2.500.000", "Rp3.000.000"],
    correctAnswerIndex: 1,
    explanation:
      "Total biaya:\n- Deterjen & pewangi: Rp2.500.000\n- Listrik & air: Rp1.800.000\n- Gaji karyawan: Rp3.000.000\n- Sewa tempat: Rp1.500.000\n- Iklan online: Rp500.000\n- Perbaikan mesin cuci: Rp700.000\n\nTotal = 2.500.000 + 1.800.000 + 3.000.000 + 1.500.000 + 500.000 + 700.000 = Rp10.000.000\n\nLaba bersih = Pendapatan - Total biaya\n= Rp12.000.000 - Rp10.000.000\n= Rp2.000.000\n\n💡 Insight untuk UMKM:\nBiaya perbaikan dan pemeliharaan (maintenance) adalah biaya operasional yang harus dimasukkan dalam perhitungan laba rugi. Banyak UMKM kaget ketika akhir bulan uangnya tidak sesuai perkiraan karena lupa memasukkan biaya perbaikan yang tiba-tiba muncul.",
  },
  {
    id: 4,
    title: "Arus Kas vs Laba",
    question:
      "Konveksi mendapat order 100 jersey senilai Rp25.000.000.\nPelanggan membayar DP 30% di awal. Sisa 70% akan dibayar 30 hari setelah barang dikirim.\n\nBiaya produksi yang harus dibayar TUNAI sebelum pengiriman:\n- Bahan baku: Rp15.000.000\n- Jasa sablon: Rp5.000.000\n- Gaji karyawan: Rp3.000.000\n\nPertanyaan:\nBerapa arus kas konveksi pada hari pengiriman barang (sebelum menerima pelunasan)?",
    options: [
      "Positif Rp7.500.000",
      "Negatif Rp5.500.000",
      "Positif Rp2.500.000",
      "Negatif Rp15.500.000",
    ],
    correctAnswerIndex: 3,
    explanation:
      "Kas masuk saat pengiriman:\nDP = 30% × Rp25.000.000 = Rp7.500.000\n\nKas keluar (dibayar tunai semua):\n- Bahan baku: Rp15.000.000\n- Jasa sablon: Rp5.000.000\n- Gaji karyawan: Rp3.000.000\nTotal kas keluar = 15.000.000 + 5.000.000 + 3.000.000 = Rp23.000.000\n\nArus kas = Kas masuk - Kas keluar\n= Rp7.500.000 - Rp23.000.000\n= -Rp15.500.000 (negatif Rp15.500.000)\n\n💡 Insight untuk UMKM:\nLABA TIDAK SAMA DENGAN ARUS KAS. Bisnis bisa untung secara laporan keuangan tetapi bangkrut karena kehabisan uang tunai. Ini adalah penyebab utama kegagalan UMKM. Selalu hitung kapan uang masuk dan kapan uang keluar, bukan hanya untung rugi.",
  },
  {
    id: 5,
    title: "Pajak UMKM",
    question:
      "Restoran Padang punya omzet per bulan:\n\nMinggu - Omzet\n- Minggu 1: Rp8.000.000\n- Minggu 2: Rp9.500.000\n- Minggu 3: Rp7.500.000\n- Minggu 4: Rp10.000.000\n\nRestoran menggunakan tarif PPh Final UMKM 0,5% dari omzet bulanan.\n\nPertanyaan:\nBerapa pajak yang harus dibayarkan restoran untuk bulan tersebut?",
    options: ["Rp87.500", "Rp125.000", "Rp175.000", "Rp210.000"],
    correctAnswerIndex: 2,
    explanation:
      "Total omzet bulanan:\n= 8.000.000 + 9.500.000 + 7.500.000 + 10.000.000\n= Rp35.000.000\n\nPajak = 0,5% × Omzet\n= 0,5/100 × 35.000.000\n= 0,005 × 35.000.000\n= Rp175.000\n\n💡 Insight untuk UMKM:\nPajak UMKM dihitung dari OMZET (pendapatan kotor), BUKAN dari laba bersih. Banyak UMKM salah paham dan mengira pajak hanya dari keuntungan, sehingga tidak menyisihkan uang untuk pajak. Akibatnya, saat diperiksa atau saat akan mengurus dokumen perbankan, mereka kaget dengan kewajiban pajak yang harus dibayar.",
  },
  {
    id: 6,
    title: "Modal Kerja Minimum",
    question:
      "Toko sembako punya data:\n- Pembelian barang per bulan: Rp30.000.000\n- Penjualan per bulan: Rp40.000.000\n- Rata-rata barang tersimpan di gudang: 20 hari\n- Rata-rata pelanggan bayar: 15 hari setelah beli\n- Biaya operasional selain pembelian barang (gaji, sewa, listrik) per bulan: Rp9.000.000\n\nPertanyaan:\nBerapa modal kerja minimum yang harus disediakan pemilik toko?",
    options: ["Rp15.000.000", "Rp30.000.000", "Rp45.500.000", "Rp60.000.000"],
    correctAnswerIndex: 2,
    explanation:
      'Langkah 1: Hitung siklus kas\nHari barang di gudang = 20 hari\nHari piutang (pelanggan bayar) = 15 hari\nSiklus kas = 20 + 15 = 35 hari\n\nLangkah 2: Hitung biaya per hari\nPembelian barang per hari = Rp30.000.000 ÷ 30 = Rp1.000.000\nBiaya operasional per hari = Rp9.000.000 ÷ 30 = Rp300.000\nTotal biaya per hari = Rp1.000.000 + Rp300.000 = Rp1.300.000\n\nLangkah 3: Hitung modal kerja minimum\nModal kerja = Total biaya per hari × Siklus kas\n= Rp1.300.000 × 35\n= Rp45.500.000\n\n💡 Insight untuk UMKM:\nModal kerja adalah uang yang "terjebak" dalam siklus usaha: uang dipakai beli barang, barang disimpan, barang dijual secara kredit, lalu menunggu pelanggan bayar. Selama 35 hari itu, uang tidak bisa dipakai untuk keperluan lain.\nSemakin lama barang disimpan di gudang dan semakin lama pelanggan membayar, semakin besar modal kerja yang dibutuhkan. UMKM sering kehabisan uang bukan karena rugi, tetapi karena uang tertahan di barang dan piutang. Solusinya: perpendek siklus kas dengan sistem persediaan yang tepat (misalnya just in time) dan perbaiki sistem penagihan piutang.',
  },
  {
    id: 7,
    title: "BEP (Break Even Point)",
    question:
      "Kafe punya:\n- Biaya tetap per bulan (sewa, gaji tetap, listrik): Rp15.000.000\n- Harga jual per gelas kopi: Rp25.000\n- Biaya variabel per gelas (biji kopi, gula, susu, cup): Rp10.000\n\nPertanyaan:\nBerapa jumlah gelas kopi minimal yang harus dijual setiap bulan agar kafe tidak rugi (BEP unit)?",
    options: ["600 gelas", "800 gelas", "1.000 gelas", "1.200 gelas"],
    correctAnswerIndex: 2,
    explanation:
      "Rumus BEP (unit):\nBEP = Biaya tetap ÷ (Harga jual - Biaya variabel per unit)\n= Rp15.000.000 ÷ (Rp25.000 - Rp10.000)\n= Rp15.000.000 ÷ Rp15.000\n= 1.000 gelas\n\nVerifikasi:\nJika menjual 1.000 gelas:\n- Pendapatan = 1.000 × Rp25.000 = Rp25.000.000\n- Biaya variabel = 1.000 × Rp10.000 = Rp10.000.000\n- Total biaya = Rp10.000.000 + Rp15.000.000 = Rp25.000.000\nLaba = 0 (impas)\n\n💡 Insight untuk UMKM:\nSebelum memulai usaha, hitung BEP. Jika pembeli hanya mampu membeli 800 gelas per bulan, maka usaha PASTI rugi. Pilihan yang tersedia:\n1. Kurangi biaya tetap (cari sewa lebih murah, efisiensi gaji)\n2. Naikkan harga jual\n3. Cari lokasi dengan permintaan lebih tinggi\n\nJangan memaksakan buka usaha jika BEP tidak tercapai.",
  },
  {
    id: 8,
    title: "Strategi Diskon & Volume",
    question:
      "Butik menjual hijab dengan:\n- Harga normal: Rp50.000\n- HPP: Rp30.000\n- Biaya operasional tetap per bulan: Rp5.000.000\n- Penjualan normal: 500 pcs per bulan\n\nButik ingin diskon 20% selama satu bulan. Diperkirakan permintaan naik 60%.\n\nPertanyaan:\nBagaimana perubahan laba bersih butik dibanding bulan normal?",
    options: [
      "Naik Rp1.000.000",
      "Turun Rp1.000.000",
      "Naik Rp500.000",
      "Turun Rp2.000.000",
    ],
    correctAnswerIndex: 3,
    explanation:
      "Bulan normal:\nPendapatan: 500 × Rp50.000 = Rp25.000.000\nHPP: 500 × Rp30.000 = Rp15.000.000\nLaba kotor: Rp10.000.000\nLaba bersih: Rp10.000.000 - Rp5.000.000 = Rp5.000.000\n\nBulan diskon:\nHarga diskon: Rp50.000 × 0,8 = Rp40.000\nVolume: 500 × 1,6 = 800 pcs\nPendapatan: 800 × Rp40.000 = Rp32.000.000\nHPP: 800 × Rp30.000 = Rp24.000.000\nLaba kotor: Rp8.000.000\nLaba bersih: Rp8.000.000 - Rp5.000.000 = Rp3.000.000\n\nPerubahan laba = Rp3.000.000 - Rp5.000.000 = -Rp2.000.000 (turun Rp2 juta)\n\nVerifikasi:\nMeskipun volume naik 60% dan pendapatan naik dari Rp25 juta menjadi Rp32 juta, laba justru turun karena margin per unit mengecil dari Rp20.000 menjadi Rp10.000.\n\n💡 Insight untuk UMKM:\nDiskon tidak selalu menguntungkan. Sebelum memberikan diskon, hitung berapa persen kenaikan volume yang dibutuhkan agar laba tetap sama.\nRumusnya:\nPersentase kenaikan volume yang dibutuhkan = Persentase diskon ÷ (Margin awal - Persentase diskon)\n\nDalam kasus ini:\nMargin awal = (50.000 - 30.000) ÷ 50.000 = 40%\nDiskon 20% → butuh kenaikan volume = 20% ÷ (40% - 20%) = 20% ÷ 20% = 100%\nArtinya, butuh kenaikan volume 100% (menjadi 1.000 pcs) agar laba tetap sama. Karena hanya naik 60%, maka laba turun.",
  },
  {
    id: 9,
    title: "Laba Bersih & Alokasi Investasi",
    question:
      "UMKM keripik punya data tahun ini:\n- Omzet: Rp500.000.000\n- Laba bersih = 20% dari omzet\n- Tarif pajak final UMKM: 0,5% dari omzet (sudah termasuk dalam perhitungan laba bersih 20%)\n\nPemilik ingin membeli mesin pengemas otomatis Rp40.000.000 tahun depan. Ia akan mengalokasikan 20% dari laba bersih setiap bulan untuk ditabung membeli mesin.\n\nPertanyaan:\nBerapa minimal omzet tahun depan yang harus dicapai agar uang tabungan dari laba bersih cukup untuk membeli mesin dalam 12 bulan? (Asumsi struktur biaya sama)",
    options: [
      "Rp600.000.000",
      "Rp800.000.000",
      "Rp1.000.000.000",
      "Rp1.200.000.000",
    ],
    correctAnswerIndex: 2,
    explanation:
      "Langkah 1: Pahami rumus laba bersih per tahun\nLaba bersih = 20% × Omzet\nLaba bersih = 0,2 × O\n\nLangkah 2: Tabungan per tahun dari alokasi 20% laba bersih\nTabungan per tahun = 20% × Laba bersih\n= 0,2 × (0,2 × O)\n= 0,04 × O\n\nLangkah 3: Syarat cukup untuk beli mesin Rp40.000.000\n0,04 × O = Rp40.000.000\nO = Rp40.000.000 ÷ 0,04\nO = Rp1.000.000.000\n\nVerifikasi:\nOmzet Rp1.000.000.000:\nLaba bersih = 20% × 1M = Rp200.000.000\nTabungan (20% dari laba) = 0,2 × 200.000.000 = Rp40.000.000 ✅\n\n💡 Insight untuk UMKM:\nMembeli aset dari laba butuh perencanaan keuangan yang matang. Kesalahan umum UMKM:\n1. Menggunakan uang operasional untuk beli aset → kekurangan modal kerja\n2. Tidak menyisihkan laba secara disiplin → uang habis untuk konsumsi\n3. Tidak menghitung berapa lama waktu yang dibutuhkan untuk mengumpulkan dana\nSolusi: Pisahkan rekening khusus untuk investasi, auto-debit dari rekening operasional setiap bulan.",
  },
  {
    id: 10,
    title: "Laporan Arus Kas",
    question:
      "Data catering bulan Maret:\n\nTransaksi - Jumlah\n- Penerimaan dari pelanggan: Rp55.000.000\n- Pembelian bahan baku: Rp25.000.000\n- Pembayaran gaji karyawan: Rp12.000.000\n- Pembayaran sewa dapur: Rp5.000.000\n- Pembelian kendaraan operasional (tunai): Rp30.000.000\n- Menerima pinjaman bank: Rp20.000.000\n\nPertanyaan:\nBerapa arus kas bersih bulan Maret?",
    options: [
      "Positif Rp3.000.000",
      "Negatif Rp3.000.000",
      "Positif Rp8.000.000",
      "Negatif Rp8.000.000",
    ],
    correctAnswerIndex: 0,
    explanation:
      "Kas masuk:\n- Penerimaan pelanggan: Rp55.000.000\n- Pinjaman bank: Rp20.000.000\nTotal kas masuk = Rp55.000.000 + Rp20.000.000 = Rp75.000.000\n\nKas keluar:\n- Bahan baku: Rp25.000.000\n- Gaji karyawan: Rp12.000.000\n- Sewa dapur: Rp5.000.000\n- Kendaraan operasional: Rp30.000.000\nTotal kas keluar = 25.000.000 + 12.000.000 + 5.000.000 + 30.000.000 = Rp72.000.000\n\nArus kas bersih = Kas masuk - Kas keluar\n= Rp75.000.000 - Rp72.000.000\n= +Rp3.000.000 (positif Rp3 juta)\n\nVerifikasi:\n1. Pembelian kendaraan adalah aktivitas investasi (capital expenditure), tetap dimasukkan dalam arus kas\n2. Pinjaman bank adalah aktivitas pendanaan, tetap dimasukkan dalam arus kas\nLaporan arus kas mencatat SEMUA pergerakan uang tunai, tidak peduli sifat transaksinya\n\n💡 Insight untuk UMKM:\nLaporan arus kas berbeda dengan laporan laba rugi. Arus kas positif Rp3 juta belum tentu berarti usaha untung (karena ada pinjaman). Dan sebaliknya, usaha bisa untung besar tetapi arus kas negatif (karena uang tertahan di piutang). UMKM WAJIB membuat kedua laporan ini: laba rugi untuk melihat kinerja usaha, arus kas untuk melihat kesehatan likuiditas.",
  },
];
