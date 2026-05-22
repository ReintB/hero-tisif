import { act, renderHook } from "@testing-library/react-native";
import { useKalkulatorPajak } from "../../hooks/useKalkulatorPajak";

describe("useKalkulatorPajak", () => {
  it("harus mengkalkulasi pajak dengan default tarif 0.5%", () => {
    const { result } = renderHook(() => useKalkulatorPajak());

    act(() => {
      result.current.state.setOmzet("10000000"); // 10 juta
    });

    // Perhitungan pajak = 10juta * 0.5% = 50.000
    expect(result.current.results.totalPajak).toBe(50000);
    expect(result.current.results.sisaOmzet).toBe(9950000);
  });

  it("menampilkan error jika omzet kosong lalu coba dihitung", () => {
    const { result } = renderHook(() => useKalkulatorPajak());

    act(() => {
      result.current.actions.handleCalculate();
    });

    expect(result.current.state.calculated).toBe(false);
    expect(result.current.state.error).toBe("Total Omzet tidak boleh kosong.");
  });

  it("dapat me-reset nilai dengan actions reset", () => {
    const { result } = renderHook(() => useKalkulatorPajak());

    act(() => {
      result.current.state.setOmzet("20000000");
      result.current.state.setPeriode("Tahun");
    });

    expect(result.current.state.omzet).toBe("20000000");
    expect(result.current.state.periode).toBe("Tahun");

    act(() => {
      result.current.actions.handleReset();
    });

    expect(result.current.state.omzet).toBe("");
    expect(result.current.state.periode).toBe("Bulan");
    expect(result.current.state.calculated).toBe(false);
  });
});
