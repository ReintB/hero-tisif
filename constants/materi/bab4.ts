import { Materi } from "../../types/edukasi";

export const materiBab4: Materi = {
  id: "4",
  bab: "BAB IV",
  judul: "Penentuan Harga Pokok (HPP)",
  konten: [
    { type: "h2", text: "Pengantar" },
    {
      type: "p",
      text: "Dalam kegiatan bisnis, khususnya perusahaan yang memproduksi atau menjual barang, sangat penting untuk mengetahui berapa biaya yang dikeluarkan. Biaya ini digunakan sebagai dasar dalam menentukan harga jual dan menghitung keuntungan. Dua konsep utama yang digunakan adalah:\n  - Harga Pokok Produksi (HPP Produksi)\n  - Harga Pokok Penjualan (HPP)",
    },
    {
      type: "p",
      text: "Harga Pokok Produksi adalah seluruh biaya yang dikeluarkan perusahaan untuk menghasilkan suatu barang atau jasa dalam periode tertentu. Biaya ini mencakup semua pengeluaran sejak awal proses produksi hingga barang siap digunakan atau dijual.",
    },
    {
      type: "p",
      text: "Harga Pokok Penjualan adalah biaya dari barang yang sudah berhasil dijual kepada konsumen dalam satu periode tertentu. Tidak semua barang yang diproduksi dihitung, melainkan hanya barang yang benar-benar terjual. HPP digunakan untuk menghitung laba perusahaan dalam laporan keuangan.",
    },
    {
      type: "highlight",
      text: "Hubungan keduanya: barang diproduksi (HPP Produksi) -> disimpan sebagai persediaan -> ketika terjual, biayanya menjadi HPP Penjualan.",
    },
    { type: "h2", text: "Harga Pokok Produksi" },
    { type: "subtitle", text: "Unsur-unsur HPP Produksi (3 komponen utama):" },
    {
      type: "p",
      text: "- Biaya bahan baku langsung\n  Merupakan biaya bahan utama yang digunakan dalam pembuatan produk.\n  Contoh: Kain untuk membuat baju atau kayu untuk membuat meja.\n\n- Biaya tenaga kerja langsung\n  Merupakan upah yang dibayarkan kepada pekerja yang terlibat langsung dalam proses produksi, seperti operator mesin atau tukang jahit.\n\n- Biaya overhead pabrik\n  Merupakan biaya tambahan selain bahan baku dan tenaga kerja langsung.\n  Contoh: Biaya listrik, perawatan mesin, dan penyusutan peralatan.",
    },
    {
      type: "p",
      text: "Selain tiga komponen tersebut, dalam perhitungan juga diperhatikan persediaan barang dalam proses (barang yang belum selesai diproduksi). Jika ada persediaan awal dan akhir barang dalam proses, maka akan mempengaruhi total biaya produksi.",
    },
    {
      type: "formula",
      text: "HPP Produksi = Biaya Bahan Baku + Biaya Tenaga Kerja Langsung\n             + Biaya Overhead Pabrik\n             + (Persediaan Awal Barang dalam Proses\n                - Persediaan Akhir Barang dalam Proses)",
    },
    { type: "subtitle", text: "Tujuan menghitung HPP Produksi:" },
    {
      type: "p",
      text: "- Menentukan harga jual produk\n- Mengendalikan biaya produksi\n- Menilai efisiensi kegiatan produksi\n- Membantu pengambilan keputusan dalam bisnis",
    },
    { type: "h2", text: "Harga Pokok Penjualan" },
    {
      type: "p",
      text: "Harga Pokok Penjualan adalah biaya yang dikeluarkan untuk barang yang telah terjual dalam suatu periode. HPP sangat penting karena digunakan untuk menghitung laba kotor perusahaan.\n\n- Perusahaan dagang: perhitungan HPP lebih sederhana karena hanya membeli dan menjual barang tanpa mengolahnya.\n- Perusahaan manufaktur: HPP dihitung setelah mengetahui Harga Pokok Produksi.",
    },
    { type: "subtitle", text: "Komponen utama HPP:" },
    {
      type: "p",
      text: "- Persediaan awal  : barang yang tersedia di awal periode\n- Pembelian atau produksi selama periode: barang yang dibeli atau diproduksi\n- Persediaan akhir : barang yang masih tersisa di akhir periode",
    },
    {
      type: "formula",
      text: "Rumus HPP (Perusahaan Dagang):\nHPP = Persediaan Awal + Pembelian - Persediaan Akhir\n\nRumus HPP (Perusahaan Manufaktur):\nHPP = Persediaan Barang Jadi Awal + Harga Pokok Produksi\n      - Persediaan Barang Jadi Akhir",
    },
    { type: "subtitle", text: "Fungsi utama HPP:" },
    {
      type: "p",
      text: "- Menentukan laba kotor perusahaan\n- Menjadi dasar dalam penetapan harga jual\n- Mengevaluasi efisiensi biaya produksi atau pembelian\n- Membantu pengambilan keputusan bisnis\n- Mengontrol persediaan barang",
    },
    { type: "h2", text: "Perbedaan HPP Produksi dan HPP Penjualan" },
    {
      type: "p",
      text: "- HPP Produksi : berfokus pada biaya untuk menghasilkan barang\n- HPP Penjualan: berfokus pada biaya barang yang sudah terjual\n- HPP Produksi digunakan saat proses produksi berlangsung\n- HPP Penjualan digunakan saat menghitung laba dalam laporan keuangan\n\nDengan memahami kedua konsep ini, perusahaan dapat menentukan harga jual yang tepat, mengontrol biaya, serta menghitung laba dengan lebih akurat.",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan:
        "Suatu perusahaan manufaktur ingin mengetahui total biaya yang dikeluarkan untuk menghasilkan barang jadi selama satu periode. Biaya tersebut mencakup bahan baku, tenaga kerja langsung, dan biaya overhead pabrik. Berdasarkan pernyataan tersebut, istilah yang paling tepat adalah:",
      opsi: [
        "Harga Pokok Penjualan",
        "Harga Pokok Produksi",
        "Laba Kotor",
        "Biaya Operasional",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Harga Pokok Produksi (HPPd) adalah seluruh biaya yang dikeluarkan untuk menghasilkan barang, yang terdiri dari bahan baku langsung, tenaga kerja langsung, dan overhead pabrik.",
    },
    {
      id: 2,
      pertanyaan:
        "Dalam proses produksi, perusahaan mengeluarkan biaya untuk membeli bahan mentah yang secara langsung digunakan dalam pembuatan produk. Biaya ini termasuk dalam komponen utama HPPd. Biaya tersebut disebut sebagai:",
      opsi: [
        "Biaya overhead pabrik",
        "Biaya tenaga kerja tidak langsung",
        "Biaya bahan baku langsung",
        "Biaya administrasi",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Bahan baku langsung adalah bahan yang digunakan secara langsung dalam proses produksi dan menjadi bagian dari produk jadi. Contohnya bahan kain pada industri pakaian atau kayu pada industri mebel.",
    },
    {
      id: 3,
      pertanyaan:
        "Sebuah perusahaan menghitung total biaya produksi yang terdiri dari bahan baku langsung, tenaga kerja langsung, dan biaya overhead pabrik. Selain itu, perusahaan juga mempertimbangkan persediaan barang dalam proses awal dan akhir. Hal ini menunjukkan bahwa perusahaan sedang menghitung:",
      opsi: [
        "Harga Pokok Penjualan",
        "Harga Pokok Produksi",
        "Biaya Tetap",
        "Biaya Variabel",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Jika dalam perhitungan terdapat komponen persediaan barang dalam proses (awal dan akhir), maka itu adalah ciri khas perhitungan HPPd. HPP hanya fokus pada barang yang sudah terjual.",
    },
    {
      id: 4,
      pertanyaan:
        "Perusahaan dagang memiliki data: persediaan awal Rp50.000.000, pembelian Rp120.000.000, dan persediaan akhir Rp40.000.000. Berdasarkan data tersebut, nilai Harga Pokok Penjualan (HPP) yang benar adalah:",
      opsi: ["Rp90.000.000", "Rp100.000.000", "Rp110.000.000", "Rp130.000.000"],
      jawabanBenar: 3,
      pembahasan:
        "Rumus HPP perusahaan dagang: HPP = Persediaan Awal + Pembelian - Persediaan Akhir = 50.000.000 + 120.000.000 - 40.000.000 = 130.000.000",
    },
    {
      id: 5,
      pertanyaan:
        "Dalam laporan keuangan perusahaan manufaktur, HPP digunakan untuk mengetahui biaya barang yang telah terjual dalam suatu periode. Perhitungan ini diperoleh dari penjumlahan persediaan awal barang jadi dan harga pokok produksi, kemudian dikurangi dengan persediaan akhir barang jadi. Pernyataan ini menunjukkan bahwa HPP digunakan untuk:",
      opsi: [
        "Menentukan total biaya produksi",
        "Menentukan biaya barang yang terjual",
        "Menghitung biaya bahan baku",
        "Menentukan biaya tenaga kerja",
      ],
      jawabanBenar: 1,
      pembahasan:
        "HPP berfungsi untuk menghitung biaya barang yang sudah terjual, bukan yang diproduksi. Ini digunakan dalam laporan laba rugi untuk menentukan laba kotor.",
    },
    {
      id: 6,
      pertanyaan:
        "Salah satu manfaat utama menghitung Harga Pokok Produksi adalah membantu perusahaan dalam menentukan harga jual produk yang tepat. Hal ini karena perusahaan dapat:",
      opsi: [
        "Menghindari pajak yang tinggi",
        "Mengetahui total biaya produksi secara akurat",
        "Mengurangi jumlah tenaga kerja",
        "Menentukan biaya pemasaran",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Dengan mengetahui HPPd secara akurat, perusahaan dapat menentukan harga jual yang mencakup biaya dan menghasilkan keuntungan.",
    },
    {
      id: 7,
      pertanyaan:
        "Sebuah perusahaan manufaktur memiliki data: bahan baku langsung Rp100.000.000, tenaga kerja langsung Rp50.000.000, overhead pabrik Rp30.000.000, persediaan awal barang dalam proses Rp10.000.000, dan persediaan akhir Rp5.000.000. Berapakah Harga Pokok Produksi?",
      opsi: [
        "Rp175.000.000",
        "Rp180.000.000",
        "Rp185.000.000",
        "Rp190.000.000",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Rumus HPPd: HPPd = Bahan Baku + Tenaga Kerja + Overhead + (Persediaan Awal - Persediaan Akhir) = 100.000.000 + 50.000.000 + 30.000.000 + (10.000.000 - 5.000.000) = 180.000.000 + 5.000.000 = 185.000.000",
    },
    {
      id: 8,
      pertanyaan:
        "Dalam suatu perusahaan, peningkatan biaya overhead pabrik tanpa diikuti peningkatan efisiensi produksi dapat berdampak langsung terhadap perhitungan HPP dan laba perusahaan. Dampak yang paling mungkin terjadi adalah:",
      opsi: [
        "HPP menurun dan laba meningkat",
        "HPP meningkat dan laba menurun",
        "HPP tetap dan laba meningkat",
        "HPP menurun dan laba tetap",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Jika biaya overhead naik, maka total biaya produksi (HPPd) meningkat. Jika harga jual tetap, maka laba akan menurun karena biaya lebih besar.",
    },
    {
      id: 9,
      pertanyaan:
        "Perusahaan manufaktur menghitung HPP untuk mengevaluasi efisiensi operasional. Jika diketahui bahwa biaya produksi meningkat namun harga jual tetap, maka kondisi yang paling mungkin terjadi adalah:",
      opsi: [
        "Laba meningkat",
        "Laba tetap stabil",
        "Laba menurun",
        "Tidak ada pengaruh terhadap laba",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Laba = Pendapatan - Biaya. Jika biaya meningkat dan pendapatan tetap, maka laba otomatis menurun.",
    },
    {
      id: 10,
      pertanyaan:
        "Sebuah perusahaan ingin melakukan ekspansi produksi dengan membeli mesin baru. Sebelum mengambil keputusan, perusahaan melakukan analisis HPP untuk memastikan bahwa investasi tersebut akan meningkatkan efisiensi dan profitabilitas. Hal ini menunjukkan bahwa HPP berfungsi sebagai:",
      opsi: [
        "Alat untuk menghitung pajak",
        "Dasar pengambilan keputusan investasi",
        "Alat untuk menghitung gaji karyawan",
        "Dasar pencatatan kas",
      ],
      jawabanBenar: 1,
      pembahasan:
        "HPP tidak hanya digunakan untuk menghitung biaya, tetapi juga sebagai dasar pengambilan keputusan strategis seperti investasi, efisiensi produksi, dan ekspansi usaha.",
    },
  ],
};
