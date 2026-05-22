import { Materi } from "../../types/edukasi";

export const materiBab6: Materi = {
  id: "6",
  bab: "BAB VI",
  judul: "Rekonsiliasi Bank",
  konten: [
    { type: "h2", text: "Pengertian" },
    {
      type: "p",
      text: "Pada umumnya perusahaan menyimpan uangnya di Bank dan melakukan pembayaran dengan cek, kecuali pengeluaran dalam jumlah kecil. Perusahaan membuka rekening Bank untuk mencatat setiap penyetoran ke Bank, pengambilan, dan pembayaran dengan cek.\n\nSaldo rekening Bank menunjukkan jumlah uang perusahaan yang disimpan di Bank. Dalam bentuk giro/rekening koran (demand deposit):\n- Dicatat di sisi DEBET oleh perusahaan.\n- Dicatat di sisi KREDIT oleh Bank (karena merupakan utang Bank kepada nasabah).",
    },
    {
      type: "p",
      text: "Secara teoritis, saldo rekening Bank di perusahaan dan saldo rekening koran di Bank selalu sama. Namun dalam praktik, keduanya sering berbeda.",
    },
    { type: "h2", text: "Penyebab Perbedaan Saldo" },
    {
      type: "p",
      text: "Ketidaksamaan antara saldo buku (menurut perusahaan) dengan saldo Bank (menurut rekening koran) disebabkan oleh beberapa faktor berikut:",
    },
    {
      type: "subtitle",
      text: "Transaksi yang mempengaruhi saldo REKENING KORAN (sisi bank):",
    },
    {
      type: "p",
      text: "1. Simpanan/Setoran dalam Proses (Deposit in Transit)\n   Yaitu simpanan yang dilakukan oleh perusahaan (biasanya akhir bulan), tetapi oleh Bank belum dicatat (baru dicatat awal bulan berikutnya).\n   Pengaruh pada saldo bank: Menambah (+)\n\n2. Cek dalam Peredaran (Outstanding Checks)\n   Yaitu cek yang telah dikeluarkan perusahaan, tetapi oleh pemegang belum diuangkan ke Bank, sehingga pengeluaran tersebut belum dicatat oleh Bank.\n   Pengaruh pada saldo bank: Mengurangi (-)\n\n3. Uang Tunai yang Tidak atau Belum Disetorkan ke Bank\n   Pengaruh pada saldo bank: Menambah (+)\n\n4. Kesalahan dalam Pencatatan yang Dilakukan oleh Bank\n   Pengaruh pada saldo bank: Menambah atau mengurangi (+/-)",
    },
    {
      type: "subtitle",
      text: "Transaksi yang mempengaruhi saldo KAS PERUSAHAAN:",
    },
    {
      type: "p",
      text: "1. Jasa Transfer Bank\n   Yaitu penagihan piutang atau wesel atas nama perusahaan oleh Bank, tetapi belum dilaporkan kepada perusahaan.\n   Pengaruh pada saldo perusahaan: Menambah (+)\n\n2. Cek Tidak Cukup Dana / Cek Kosong (Not Sufficient Funds / NSF)\n   Yaitu cek yang diterima perusahaan kemudian didepositokan ke Bank, tetapi oleh Bank dikembalikan karena tidak cukup dana.\n   Dalam hal ini perusahaan telah mencatat sejumlah uang sebagai setoran tetapi Bank tidak mencatatnya (atau setelah mencatat kredit kemudian mengeluarkan kembali dengan mendebit karena tidak cukup dana).\n   Pengaruh pada saldo perusahaan: Mengurangi (-)",
    },
    { type: "h2", text: "Bentuk Rekonsiliasi Bank" },
    {
      type: "p",
      text: "Rekonsiliasi Bank dapat disusun dalam dua bentuk:\n\n1. Account Form / Skontro\n   Dalam bentuk ini saldo rekening Bank menurut catatan perusahaan dan saldo rekening koran Bank diperbaiki dengan bentuk sebelah-menyebelah (horizontal dua sisi berdampingan).\n\n2. Report Form / Bentuk Vertikal (Bentuk Staffel)\n   Dalam bentuk ini saldo rekening Bank menurut catatan perusahaan dan saldo rekening koran Bank diperbaiki dengan bentuk vertikal.\n   Bagian atas berisi rekonsiliasi saldo berdasar catatan perusahaan, bagian bawah berdasar rekening koran bank, atau bisa juga sebaliknya.",
    },
  ],
  kuis: [
    {
      id: 1,
      pertanyaan:
        "Perusahaan menyimpan uangnya di bank dan melakukan pembayaran menggunakan cek. Saldo rekening bank menurut perusahaan menunjukkan...",
      opsi: [
        "Jumlah utang perusahaan kepada bank",
        "Jumlah uang perusahaan yang disimpan di bank",
        "Jumlah pendapatan perusahaan",
        "Jumlah biaya operasional perusahaan",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Saldo rekening bank menurut perusahaan menunjukkan jumlah kas perusahaan yang tersimpan di bank (aktiva), bukan utang atau pendapatan.",
    },
    {
      id: 2,
      pertanyaan:
        "Menurut pihak bank, saldo rekening koran nasabah dicatat sebagai...",
      opsi: [
        "Aktiva bank di sisi debit",
        "Pendapatan bank di sisi kredit",
        "Utang bank kepada nasabah di sisi kredit",
        "Beban bank di sisi debit",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Dari sudut pandang bank, dana nasabah merupakan kewajiban (utang), sehingga dicatat di sisi kredit.",
    },
    {
      id: 3,
      pertanyaan:
        "Perbedaan saldo antara catatan perusahaan dan bank pada umumnya disebabkan oleh...",
      opsi: [
        "Kesalahan laporan laba rugi",
        "Transaksi yang belum dicatat salah satu pihak",
        "Perbedaan metode depresiasi",
        "Perbedaan jenis usaha",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Perbedaan saldo biasanya terjadi karena ada transaksi yang sudah dicatat oleh salah satu pihak tetapi belum dicatat oleh pihak lainnya.",
    },
    {
      id: 4,
      pertanyaan: "Simpanan dalam proses (deposit in transit) adalah...",
      opsi: [
        "Setoran yang sudah dicatat bank tetapi belum dicatat perusahaan",
        "Setoran yang sudah dicatat perusahaan tetapi belum dicatat bank",
        "Setoran yang hilang di bank",
        "Setoran yang dibatalkan perusahaan",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Deposit in transit terjadi ketika perusahaan sudah mencatat setoran, tetapi bank belum mencatatnya karena waktu pencatatan berbeda.",
    },
    {
      id: 5,
      pertanyaan: "Cek dalam peredaran (outstanding checks) adalah...",
      opsi: [
        "Cek yang belum dibuat perusahaan",
        "Cek yang belum dicatat perusahaan",
        "Cek yang sudah dikeluarkan tetapi belum diuangkan oleh penerima",
        "Cek yang ditolak bank",
      ],
      jawabanBenar: 2,
      pembahasan:
        "Outstanding check adalah cek yang sudah dicatat perusahaan sebagai pengeluaran, tetapi belum dicairkan sehingga bank belum mencatatnya.",
    },
    {
      id: 6,
      pertanyaan:
        "Jika terdapat cek kosong (tidak cukup dana), maka dampaknya bagi saldo kas perusahaan adalah...",
      opsi: ["Bertambah", "Tetap", "Berkurang", "Tidak berpengaruh"],
      jawabanBenar: 2,
      pembahasan:
        "Cek kosong menyebabkan saldo kas perusahaan harus dikurangi kembali karena sebelumnya sudah dianggap sebagai penerimaan.",
    },
    {
      id: 7,
      pertanyaan:
        "Hasil potongan dari bank yang belum diberitahukan kepada perusahaan akan menyebabkan saldo kas perusahaan...",
      opsi: [
        "Lebih kecil dari seharusnya",
        "Lebih besar dari seharusnya",
        "Sama dengan bank",
        "Tidak berubah",
      ],
      jawabanBenar: 0,
      pembahasan:
        "Karena perusahaan belum mencatat penerimaan tersebut, maka saldo kas menurut perusahaan lebih kecil dibandingkan saldo sebenarnya.",
    },
    {
      id: 8,
      pertanyaan:
        "Kesalahan pencatatan oleh bank dapat menyebabkan selisih saldo. Jika bank mencatat terlalu besar, maka penyesuaian pada rekonsiliasi adalah...",
      opsi: [
        "Menambah saldo bank",
        "Mengurangi saldo bank",
        "Menambah saldo perusahaan",
        "Tidak perlu penyesuaian",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Jika bank mencatat terlalu besar, maka saldo harus dikurangi agar sesuai dengan kondisi sebenarnya.",
    },
    {
      id: 9,
      pertanyaan:
        "Dalam bentuk rekonsiliasi bank skontro (account form), penyajian dilakukan dengan cara...",
      opsi: [
        "Vertikal satu kolom",
        "Horizontal dua sisi berdampingan",
        "Hanya mencatat saldo perusahaan",
        "Tanpa perbandingan saldo",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Bentuk skontro menyajikan saldo perusahaan dan bank secara berdampingan untuk memudahkan perbandingan.",
    },
    {
      id: 10,
      pertanyaan: "Tujuan utama penyusunan rekonsiliasi bank adalah...",
      opsi: [
        "Menghitung laba perusahaan",
        "Menyesuaikan perbedaan saldo antara perusahaan dan bank",
        "Menentukan harga jual produk",
        "Menghitung pajak perusahaan",
      ],
      jawabanBenar: 1,
      pembahasan:
        "Rekonsiliasi bank bertujuan untuk menjelaskan dan menyesuaikan perbedaan saldo antara catatan perusahaan dan bank agar sesuai.",
    },
  ],
};
