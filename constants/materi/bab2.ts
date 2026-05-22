import { Materi } from "../../types/edukasi";

export const materiBab2: Materi = {
  id: "2",
  bab: "BAB II",
  judul: "Siklus Akuntansi",
  konten: [
    { type: "h2", text: "Definisi Siklus Akuntansi" },
    {
      type: "p",
      text: "Siklus akuntansi adalah serangkaian proses sistematis dan berulang untuk mencatat, mengklasifikasikan, mengikhtisarkan, dan melaporkan transaksi keuangan perusahaan dalam satu periode tertentu (bulanan/tahunan). Siklus ini bertujuan memastikan akurasi data keuangan guna menghasilkan laporan keuangan (laba rugi, neraca) yang andal bagi pengambilan keputusan.",
    },
    { type: "h2", text: "Istilah Dasar" },
    {
      type: "p",
      text: "- Transaksi      : Kejadian yang mengubah uang usaha (jual, beli, bayar)\n- Akun           : Kategori pencatatan (Kas, Pendapatan, Beban, Hutang)\n- Jurnal         : Buku catatan harian urut tanggal\n- Buku Besar     : Kumpulan semua akun (kartu Kas, kartu Pendapatan, dll)\n- Neraca Saldo   : Daftar cek apakah debit = kredit\n- Jurnal Penyesuaian : Koreksi di akhir bulan untuk transaksi yang lupa",
    },
    { type: "h2", text: "Jenis Akun (Hanya 5)" },
    {
      type: "p",
      text: "- Aset       | Contoh: Kas, Piutang, Peralatan, Perlengkapan | Aturan: Bertambah di Debit\n- Hutang     | Contoh: Hutang Usaha                          | Aturan: Bertambah di Kredit\n- Modal      | Contoh: Modal Pemilik                         | Aturan: Bertambah di Kredit\n- Pendapatan | Contoh: Penjualan                             | Aturan: Bertambah di Kredit\n- Beban      | Contoh: Gaji, Listrik                         | Aturan: Bertambah di Debit",
    },
    { type: "h2", text: "Tahapan Menyusun Laporan Keuangan" },
    { type: "subtitle", text: "Tahap 1: Identifikasi Transaksi" },
    {
      type: "p",
      text: 'Kumpulkan semua bukti (nota, struk, kwitansi).\nMudahnya: "Ada transaksi apa hari ini?"',
    },
    { type: "subtitle", text: "Tahap 2: Analisis Transaksi" },
    {
      type: "p",
      text: 'Tentukan akun yang terpengaruh (debit atau kredit).\nMudahnya: "Transaksi ini masuk ke akun mana?"',
    },
    { type: "subtitle", text: "Tahap 3: Pencatatan Jurnal" },
    {
      type: "p",
      text: 'Catat ke buku jurnal urut tanggal.\nMudahnya: "Tulis di buku harian keuangan."',
    },
    { type: "subtitle", text: "Tahap 4: Posting ke Buku Besar" },
    {
      type: "p",
      text: 'Pindahkan jurnal ke kartu akun masing-masing.\nMudahnya: "Pindahin ke kartu akun."',
    },
    { type: "subtitle", text: "Tahap 5: Neraca Saldo & Jurnal Penyesuaian" },
    {
      type: "p",
      text: 'Cek apakah debit = kredit. Jika belum, cari kesalahan. Buat jurnal koreksi untuk transaksi yang terlewat.\nMudahnya: "Cek keseimbangan, betulkan yang salah."',
    },
    { type: "subtitle", text: "Tahap 6: Buat Laporan Keuangan" },
    {
      type: "p",
      text: 'Hasilkan 4 laporan:\n  1. Laba Rugi (untung/rugi)\n  2. Perubahan Modal (modal naik/turun)\n  3. Neraca (aset = hutang + modal)\n  4. Arus Kas (uang masuk/keluar)\nMudahnya: "Jadikan laporan akhir."',
    },
    { type: "subtitle", text: "Tahap 7: Jurnal Penutup" },
    {
      type: "p",
      text: 'Tutup akun pendapatan dan beban jadi nol.\nMudahnya: "Reset ke nol untuk bulan baru."',
    },
    { type: "subtitle", text: "Tahap 8: Neraca Saldo Setelah Penutupan" },
    {
      type: "p",
      text: 'Cek ulang setelah ditutup (opsional).\nMudahnya: "Cek sekali lagi."',
    },
    { type: "subtitle", text: "Tahap 9: Jurnal Pembalik" },
    {
      type: "p",
      text: 'Balik jurnal penyesuaian tertentu (opsional).\nMudahnya: "Siapkan untuk bulan depan."',
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan:
        "Siklus akuntansi merupakan serangkaian proses yang dilakukan secara sistematis untuk mencatat hingga melaporkan transaksi keuangan dalam suatu periode tertentu. Tujuan utama dari siklus akuntansi adalah:",
      opsi: [
        "Menghitung pajak perusahaan",
        "Menghasilkan laporan keuangan yang akurat",
        "Menentukan harga jual produk",
        "Mengatur kegiatan operasional",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Tujuan utama siklus akuntansi adalah menghasilkan laporan keuangan yang akurat dan dapat dipercaya sebagai dasar pengambilan keputusan. Proses ini memastikan setiap transaksi dicatat dan diolah dengan benar.",
    },
    {
      id: 2,
      pertanyaan:
        "Tahap awal dalam siklus akuntansi adalah mengidentifikasi transaksi keuangan yang terjadi dalam perusahaan. Kegiatan ini bertujuan untuk:",
      opsi: [
        "Menghitung laba rugi",
        "Menentukan akun yang terlibat",
        "Menyusun laporan keuangan",
        "Menutup akun",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Identifikasi transaksi bertujuan mengenali transaksi yang terjadi dan menentukan akun-akun yang terpengaruh, sehingga dapat dilanjutkan ke tahap analisis dan pencatatan.",
    },
    {
      id: 3,
      pertanyaan:
        "Setelah transaksi diidentifikasi, langkah berikutnya adalah menganalisis transaksi. Analisis ini dilakukan untuk:",
      opsi: [
        "Menghitung saldo akhir",
        "Menentukan pengaruh transaksi terhadap akun",
        "Menyusun jurnal penutup",
        "Membuat laporan keuangan",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Analisis transaksi dilakukan untuk mengetahui dampak transaksi terhadap posisi keuangan, termasuk menentukan apakah akun bertambah atau berkurang serta posisi debit dan kreditnya.",
    },
    {
      id: 4,
      pertanyaan:
        "Setiap transaksi yang telah dianalisis kemudian dicatat secara kronologis dalam jurnal umum. Tahapan ini disebut:",
      opsi: [
        "Posting",
        "Jurnal penutup",
        "Pencatatan dalam jurnal",
        "Neraca saldo",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Pencatatan dalam jurnal merupakan tahap awal pencatatan formal transaksi yang dilakukan secara kronologis, sehingga semua transaksi terdokumentasi secara sistematis.",
    },
    {
      id: 5,
      pertanyaan:
        "Setelah transaksi dicatat dalam jurnal, langkah selanjutnya adalah memindahkan data ke buku besar. Tujuan dari tahap ini adalah:",
      opsi: [
        "Mengelompokkan transaksi berdasarkan akun",
        "Menghitung laba rugi",
        "Menutup akun",
        "Menghapus kesalahan",
      ],
      jawabanBenar: 0,
      pembahasan:
        "Pemindahan ke buku besar bertujuan untuk mengelompokkan transaksi berdasarkan akun sehingga memudahkan dalam melihat saldo masing-masing akun dan penyusunan laporan.",
    },
    {
      id: 6,
      pertanyaan:
        "Penyusunan neraca saldo dilakukan untuk memastikan bahwa total saldo debit dan kredit seimbang. Fungsi utama neraca saldo adalah:",
      opsi: [
        "Menentukan harga jual",
        "Menguji keseimbangan pencatatan",
        "Menghitung pajak",
        "Menyusun jurnal pembalik",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Neraca saldo digunakan untuk memastikan bahwa pencatatan transaksi sudah seimbang antara debit dan kredit, sehingga dapat mendeteksi kesalahan sebelum laporan keuangan disusun.",
    },
    {
      id: 7,
      pertanyaan:
        "Jurnal penyesuaian dibuat pada akhir periode untuk menyesuaikan saldo akun agar sesuai dengan kondisi sebenarnya. Contoh transaksi yang memerlukan penyesuaian adalah:",
      opsi: [
        "Pembelian barang tunai",
        "Penjualan barang tunai",
        "Beban yang masih harus dibayar",
        "Setoran modal",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Beban yang masih harus dibayar merupakan transaksi yang belum dicatat tetapi sudah menjadi kewajiban, sehingga perlu penyesuaian agar laporan mencerminkan kondisi yang sebenarnya.",
    },
    {
      id: 8,
      pertanyaan:
        "Setelah jurnal penyesuaian dibuat, perusahaan menyusun laporan keuangan. Laporan ini disusun berdasarkan:",
      opsi: [
        "Jurnal umum",
        "Buku besar",
        "Neraca saldo setelah penyesuaian",
        "Jurnal penutup",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Laporan keuangan disusun dari neraca saldo setelah penyesuaian karena saldo tersebut sudah mencerminkan kondisi keuangan yang sebenarnya setelah semua penyesuaian dilakukan.",
    },
    {
      id: 9,
      pertanyaan:
        "Jurnal penutup dibuat pada akhir periode untuk menutup akun nominal. Akun yang ditutup dalam jurnal penutup adalah:",
      opsi: [
        "Aset dan kewajiban",
        "Modal dan utang",
        "Pendapatan dan beban",
        "Kas dan piutang",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Akun pendapatan dan beban termasuk akun nominal yang bersifat sementara, sehingga harus ditutup di akhir periode agar saldo kembali nol untuk periode berikutnya.",
    },
    {
      id: 10,
      pertanyaan:
        "Jurnal pembalik merupakan tahap opsional dalam siklus akuntansi yang dibuat di awal periode berikutnya. Tujuan utama jurnal pembalik adalah:",
      opsi: [
        "Menghapus transaksi lama",
        "Mempermudah pencatatan transaksi berulang",
        "Menghitung laba rugi",
        "Menyusun neraca saldo",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Jurnal pembalik dibuat untuk membalik jurnal penyesuaian tertentu agar pencatatan transaksi di periode berikutnya menjadi lebih sederhana dan tidak terjadi pencatatan ganda.",
    },
  ],
};
