import { useState } from "react";

export function useKalkulatorPajak() {
  // Inputs State
  const [omzet, setOmzet] = useState("");
  const [periode, setPeriode] = useState<"Bulan" | "Tahun">("Bulan");
  const [tarif, setTarif] = useState("0.5"); // Default 0.5% for UMKM PP 55/2022 (formerly PP 23/2018)

  // Results State
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Computing Logic
  const omzetValue = parseFloat(omzet.replace(/[^0-9]/g, "")) || 0;
  const tarifValue = parseFloat(tarif.replace(/[^0-9.]/g, "")) || 0.5;

  const totalPajak = omzetValue * (tarifValue / 100);

  // Laba Bersih (Estimasi, asumsi belum ada pengeluaran spesifik lain atau jika ingin dipakai nanti, tapi untuk tax calculator biasanya hanya omzet - pajak untuk sisa uang sebelum biaya lain)
  const sisaOmzet = omzetValue - totalPajak;

  const handleCalculate = () => {
    if (!omzet || parseFloat(omzet) < 0) {
      setError("Total Omzet tidak boleh kosong.");
      return;
    }
    if (!tarif || parseFloat(tarif) < 0) {
      setError("Tarif pajak harus diisi dengan benar.");
      return;
    }

    setError(null);
    setCalculated(true);
  };

  const handleReset = () => {
    setOmzet("");
    setPeriode("Bulan");
    setTarif("0.5");
    setCalculated(false);
    setError(null);
  };

  const clearError = () => setError(null);

  return {
    state: {
      omzet,
      setOmzet,
      periode,
      setPeriode,
      tarif,
      setTarif,
      calculated,
      setCalculated,
      error,
    },
    actions: {
      handleCalculate,
      handleReset,
    },
    results: {
      omzetValue,
      tarifValue,
      totalPajak,
      sisaOmzet,
    },
  };
}
