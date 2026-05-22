import { act, renderHook } from "@testing-library/react-native";
import { useKalkulatorHPP } from "../../hooks/useKalkulatorHPP";

describe("useKalkulatorHPP", () => {
  it("harus mengkalkulasi HPP dengan benar dari contoh", () => {
    const { result } = renderHook(() => useKalkulatorHPP());

    act(() => {
      // Panggil handleExample, ini akan mengisi:
      // Bahan total: 37500 (15000 + 12500 + 10000)
      // Tenaga kerja: 50000
      // Overhead: 30000
      // Unit: 100
      // HPP Per Unit = (37500 + 50000 + 30000) / 100 = 1175
      result.current.actions.handleExample();
    });

    // Cek kalkulasi dasar
    expect(result.current.computed.totalMaterialPurchase).toBe(37500);
    expect(result.current.computed.totalOtherCosts).toBe(80000);
    expect(result.current.computed.totalProductionCost).toBe(117500);
    expect(result.current.computed.hppPerUnit).toBe(1175);
  });

  it("menampilkan error jika ada text kosong", () => {
    const { result } = renderHook(() => useKalkulatorHPP());

    act(() => {
      result.current.actions.handleCalculate();
    });

    expect(result.current.state.calculated).toBe(false);
    expect(result.current.state.error).toBe("Nama produk tidak boleh kosong.");
  });

  it("dapat me-reset nilai dengan test actions", () => {
    const { result } = renderHook(() => useKalkulatorHPP());

    act(() => {
      result.current.actions.handleExample();
    });

    expect(result.current.state.productName).toBe("Es Teh");

    act(() => {
      result.current.actions.handleReset();
    });

    expect(result.current.state.productName).toBe("");
    expect(result.current.state.materials.length).toBe(1);
    expect(result.current.state.laborCost).toBe("");
    expect(result.current.state.overheadCost).toBe("");
    expect(result.current.state.producedUnits).toBe("");
    expect(result.current.state.calculated).toBe(false);
  });
});
