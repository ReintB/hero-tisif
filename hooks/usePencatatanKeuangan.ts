import { useState } from "react";

export type TransaksiType = "pemasukan" | "pengeluaran";

export interface Transaksi {
  id: string;
  type: TransaksiType;
  amount: number;
  category: string;
  date: string;
  note: string;
}

export function usePencatatanKeuangan() {
  const [transaksiList, setTransaksiList] = useState<Transaksi[]>([]);

  // State untuk form tambah transaksi
  const [type, setType] = useState<TransaksiType>("pemasukan");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // YYYY-MM-DD
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Menambah transaksi baru
  const handleAddTransaksi = () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError("Jumlah tidak boleh kosong atau 0.");
      return;
    }
    if (!category.trim()) {
      setError("Kategori harus diisi.");
      return;
    }

    const newTransaksi: Transaksi = {
      id: Date.now().toString(),
      type,
      amount: parseFloat(amount),
      category,
      date,
      note,
    };

    setTransaksiList([newTransaksi, ...transaksiList]);

    // Reset Form
    setAmount("");
    setCategory("");
    setNote("");
    setError(null);
  };

  const handleDeleteTransaksi = (id: string) => {
    setTransaksiList(transaksiList.filter((t) => t.id !== id));
  };

  const clearError = () => setError(null);

  // Computed values
  const totalPemasukan = transaksiList
    .filter((t) => t.type === "pemasukan")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalPengeluaran = transaksiList
    .filter((t) => t.type === "pengeluaran")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const saldo = totalPemasukan - totalPengeluaran;

  return {
    state: {
      transaksiList,
      type,
      setType,
      amount,
      setAmount,
      category,
      setCategory,
      date,
      setDate,
      note,
      setNote,
      error,
    },
    actions: {
      handleAddTransaksi,
      handleDeleteTransaksi,
      clearError,
    },
    computed: {
      totalPemasukan,
      totalPengeluaran,
      saldo,
    },
  };
}
