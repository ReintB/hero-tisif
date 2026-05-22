import { useState } from "react";

export interface Material {
  id: string;
  name: string;
  unit: string;
  price: string;
}

export function useKalkulatorHPP() {
  // Inputs State
  const [productName, setProductName] = useState("");
  const [materials, setMaterials] = useState<Material[]>([
    { id: Date.now().toString(), name: "", unit: "", price: "" },
  ]);
  const [laborCost, setLaborCost] = useState("");
  const [overheadCost, setOverheadCost] = useState("");
  const [producedUnits, setProducedUnits] = useState("");

  // Results State
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMargin, setSelectedMargin] = useState<
    "35" | "25" | "50" | "custom"
  >("35");
  const [customPrice, setCustomPrice] = useState("");
  const [soldUnits, setSoldUnits] = useState("");

  const addMaterial = () => {
    setMaterials([
      ...materials,
      { id: Date.now().toString(), name: "", unit: "", price: "" },
    ]);
  };

  const removeMaterial = (id: string) => {
    if (materials.length > 1) {
      setMaterials(materials.filter((m) => m.id !== id));
    }
  };

  const updateMaterial = (id: string, field: keyof Material, value: string) => {
    setMaterials(
      materials.map((m) => (m.id === id ? { ...m, [field]: value } : m)),
    );
  };

  const clearError = () => setError(null);

  const handleCalculate = () => {
    // Empty state & Error Validation
    if (!productName.trim()) {
      setError("Nama produk tidak boleh kosong.");
      return;
    }
    if (materials.some((m) => !m.name.trim() || !m.unit.trim() || !m.price)) {
      setError("Pastikan semua form bahan baku telah terisi (Nama, Satuan, Harga).");
      return;
    }
    if (!laborCost) {
      setError("Biaya Tenaga Kerja harus diisi (isi 0 jika Anda mengerjakan sendiri tanpa digaji).");
      return;
    }
    if (!overheadCost) {
      setError("Biaya Overhead harus diisi (isi 0 jika tidak ada).");
      return;
    }
    if (!producedUnits || parseFloat(producedUnits) <= 0) {
      setError("Jumlah produk dihasilkan harus lebih dari 0.");
      return;
    }

    setError(null);
    setCalculated(true);
    setSoldUnits(producedUnits); // Default sold units to produced units
  };

  const handleReset = () => {
    setProductName("");
    setMaterials([
      { id: Date.now().toString(), name: "", unit: "", price: "" },
    ]);
    setLaborCost("");
    setOverheadCost("");
    setProducedUnits("");
    setCalculated(false);
    setError(null);
    setSelectedMargin("35");
    setCustomPrice("");
    setSoldUnits("");
  };

  const handleExample = () => {
    setError(null);
    setProductName("Es Teh");
    setMaterials([
      {
        id: Date.now().toString(),
        name: "Gula pasir",
        unit: "1 kg",
        price: "15000",
      },
      {
        id: (Date.now() + 1).toString(),
        name: "Teh celup",
        unit: "1 box (25 pcs)",
        price: "12500",
      },
      {
        id: (Date.now() + 2).toString(),
        name: "Es batu",
        unit: "5 kg",
        price: "10000",
      },
    ]);
    setLaborCost("50000");
    setOverheadCost("30000");
    setProducedUnits("100");
  };

  // Computing Logic
  const totalMaterialPurchase = materials.reduce(
    (acc, m) => acc + (parseFloat(m.price) || 0),
    0,
  );

  const units = parseFloat(producedUnits) || 0;
  const labor = parseFloat(laborCost) || 0;
  const overhead = parseFloat(overheadCost) || 0;

  // Reference is total costs
  const totalOtherCosts = labor + overhead;
  const totalProductionCost = totalMaterialPurchase + totalOtherCosts;
  const hppPerUnit = units > 0 ? Math.ceil(totalProductionCost / units) : 0;

  // Margin Plans Pricing = HPP / (1 - margin%)
  const priceBagus = hppPerUnit > 0 ? Math.ceil(hppPerUnit / 0.75) : 0; // 25% margin
  const priceSangatBagus = hppPerUnit > 0 ? Math.ceil(hppPerUnit / 0.65) : 0; // 35% margin
  const priceUltraBagus = hppPerUnit > 0 ? Math.ceil(hppPerUnit / 0.5) : 0; // 50% margin

  // Determine current selling price based on selection
  let currentSellingPrice = 0;
  if (selectedMargin === "25") currentSellingPrice = priceBagus;
  else if (selectedMargin === "35") currentSellingPrice = priceSangatBagus;
  else if (selectedMargin === "50") currentSellingPrice = priceUltraBagus;
  else currentSellingPrice = parseFloat(customPrice) || 0;

  // Simulation
  const simulatedSold = parseFloat(soldUnits) || 0;
  const profitPerProduct = currentSellingPrice - hppPerUnit;
  const totalProfit = profitPerProduct * simulatedSold;

  // BEP Calculation
  const bepUnits =
    currentSellingPrice > 0
      ? Math.ceil(totalProductionCost / currentSellingPrice)
      : 0;
  const bepOmzet = totalProductionCost;
  const remainingUnitProfit = units > bepUnits ? units - bepUnits : 0;

  const bepProgress =
    units > 0 ? Math.min(100, Math.max(0, (bepUnits / units) * 100)) : 0;

  return {
    state: {
      productName,
      setProductName,
      materials,
      setMaterials,
      laborCost,
      setLaborCost,
      overheadCost,
      setOverheadCost,
      producedUnits,
      setProducedUnits,
      calculated,
      setCalculated,
      error,
      selectedMargin,
      setSelectedMargin,
      customPrice,
      setCustomPrice,
      soldUnits,
      setSoldUnits,
    },
    actions: {
      addMaterial,
      removeMaterial,
      updateMaterial,
      handleCalculate,
      handleReset,
      handleExample,
    },
    computed: {
      totalMaterialPurchase,
      units,
      labor,
      overhead,
      totalOtherCosts,
      totalProductionCost,
      hppPerUnit,
      priceBagus,
      priceSangatBagus,
      priceUltraBagus,
      currentSellingPrice,
      simulatedSold,
      profitPerProduct,
      totalProfit,
      bepUnits,
      bepOmzet,
      remainingUnitProfit,
      bepProgress,
    },
  };
}

export type KalkulatorHPPData = ReturnType<typeof useKalkulatorHPP>;
