import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { KalkulatorHPPData } from "../../hooks/useKalkulatorHPP";
import { formatRupiah } from "../../utils/currency";

export function KalkulatorResults({
  kalkulator,
}: {
  kalkulator: KalkulatorHPPData;
}) {
  const {
    state: {
      calculated,
      selectedMargin,
      setSelectedMargin,
      customPrice,
      setCustomPrice,
      soldUnits,
      setSoldUnits,
    },
    computed: {
      totalMaterialPurchase,
      units,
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
      bepProgress,
      remainingUnitProfit,
    },
  } = kalkulator;

  return (
    <>
      {/* Results Section */}
      {calculated && (
        <View className="mt-6 mx-4">
          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-base font-bold text-gray-900">
                Hasil Perhitungan
              </Text>
              <TouchableOpacity className="bg-red-600 flex-row items-center px-3 py-1.5 rounded-lg gap-1">
                <Ionicons name="download-outline" size={16} color="#fff" />
                <Text className="text-white text-xs font-semibold">PDF</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row justify-between mt-2">
              <Text className="text-[13px] text-gray-600 flex-1">
                Total Pembelian Bahan:
              </Text>
              <Text className="text-[14px] text-gray-900 font-medium">
                {formatRupiah(totalMaterialPurchase)}
              </Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-[13px] text-gray-600 flex-1">
                Total Biaya Lain (Tenaga Kerja + Overhead):
              </Text>
              <Text className="text-[14px] text-gray-900 font-medium">
                {formatRupiah(totalOtherCosts)}
              </Text>
            </View>
            <View className="h-px bg-gray-200 my-3" />
            <View className="flex-row justify-between mt-2">
              <Text className="text-[14px] text-gray-900 font-bold flex-1">
                Biaya Produksi Total:
              </Text>
              <Text className="text-[14px] text-gray-900 font-bold">
                {formatRupiah(totalProductionCost)}
              </Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-[13px] text-gray-600 flex-1">
                Jumlah Produk:
              </Text>
              <Text className="text-[14px] text-gray-900 font-medium">
                {units} unit
              </Text>
            </View>
            <View className="flex-row justify-between mt-4">
              <Text className="text-base text-gray-900 font-bold flex-1">
                HPP per Produk:
              </Text>
              <Text className="text-lg text-blue-600 font-extrabold">
                {formatRupiah(hppPerUnit)}
              </Text>
            </View>
          </View>

          <Text className="text-lg font-bold text-gray-900 text-center mt-6 mb-3">
            Saran Harga Jual
          </Text>

          <View className="gap-3 mb-4">
            <View className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="bg-amber-500 px-2 py-0.5 rounded">
                  <Text className="text-white text-[10px] font-bold">
                    BAGUS
                  </Text>
                </View>
                <Text className="text-xs text-gray-600 font-semibold">
                  Margin 25%
                </Text>
              </View>
              <Text className="text-lg font-extrabold text-amber-700 my-2">
                {formatRupiah(priceBagus)}
              </Text>
              <Text className="text-xs text-gray-500 mb-0.5">
                Profit per Produk: {formatRupiah(priceBagus - hppPerUnit)}
              </Text>
              <Text className="text-xs text-gray-500">
                Total Profit ({units} unit):{" "}
                {formatRupiah((priceBagus - hppPerUnit) * units)}
              </Text>
            </View>

            <View className="bg-green-50 border border-green-200 rounded-xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="bg-green-600 px-2 py-0.5 rounded">
                  <Text className="text-white text-[10px] font-bold">
                    SANGAT BAGUS
                  </Text>
                </View>
                <Text className="text-xs text-gray-600 font-semibold">
                  Margin 35%
                </Text>
              </View>
              <Text className="text-lg font-extrabold text-green-700 my-2">
                {formatRupiah(priceSangatBagus)}
              </Text>
              <Text className="text-xs text-gray-500 mb-0.5">
                Profit per Produk: {formatRupiah(priceSangatBagus - hppPerUnit)}
              </Text>
              <Text className="text-xs text-gray-500">
                Total Profit ({units} unit):{" "}
                {formatRupiah((priceSangatBagus - hppPerUnit) * units)}
              </Text>
            </View>

            <View className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="bg-blue-600 px-2 py-0.5 rounded">
                  <Text className="text-white text-[10px] font-bold">
                    ULTRA BAGUS
                  </Text>
                </View>
                <Text className="text-xs text-gray-600 font-semibold">
                  Margin 50%
                </Text>
              </View>
              <Text className="text-lg font-extrabold text-blue-700 my-2">
                {formatRupiah(priceUltraBagus)}
              </Text>
              <Text className="text-xs text-gray-500 mb-0.5">
                Profit per Produk: {formatRupiah(priceUltraBagus - hppPerUnit)}
              </Text>
              <Text className="text-xs text-gray-500">
                Total Profit ({units} unit):{" "}
                {formatRupiah((priceUltraBagus - hppPerUnit) * units)}
              </Text>
            </View>
          </View>

          <View className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-4">
            <Text className="text-sm font-bold text-blue-800 mb-1">
              📊 Simulasi Produk Terjual & Profit
            </Text>
            <Text className="text-xs text-blue-500 mb-3 leading-relaxed">
              Pilih saran harga jual atau gunakan harga custom, lalu masukkan
              berapa produk yang terjual.
            </Text>

            <View className="flex-row gap-2 mb-4 flex-wrap">
              <TouchableOpacity
                className={`px-3 py-1.5 rounded-full bg-white border border-blue-200 ${selectedMargin === "25" ? "bg-emerald-500 border-emerald-500" : ""}`}
                onPress={() => setSelectedMargin("25")}
              >
                <Text
                  className={`text-xs font-semibold ${selectedMargin === "25" ? "text-white" : "text-blue-600"}`}
                >
                  Bagus
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`px-3 py-1.5 rounded-full bg-white border border-blue-200 ${selectedMargin === "35" ? "bg-emerald-500 border-emerald-500" : ""}`}
                onPress={() => setSelectedMargin("35")}
              >
                <Text
                  className={`text-xs font-semibold ${selectedMargin === "35" ? "text-white" : "text-blue-600"}`}
                >
                  Sangat Bagus
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`px-3 py-1.5 rounded-full bg-white border border-blue-200 ${selectedMargin === "50" ? "bg-emerald-500 border-emerald-500" : ""}`}
                onPress={() => setSelectedMargin("50")}
              >
                <Text
                  className={`text-xs font-semibold ${selectedMargin === "50" ? "text-white" : "text-blue-600"}`}
                >
                  Ultra Bagus
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`px-3 py-1.5 rounded-full bg-white border border-blue-200 ${selectedMargin === "custom" ? "bg-emerald-500 border-emerald-500" : ""}`}
                onPress={() => setSelectedMargin("custom")}
              >
                <Text
                  className={`text-xs font-semibold ${selectedMargin === "custom" ? "text-white" : "text-blue-600"}`}
                >
                  Custom
                </Text>
              </TouchableOpacity>
            </View>

            {selectedMargin === "custom" && (
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900 mb-3"
                placeholder="Harga Jual Custom (Rp)"
                keyboardType="numeric"
                value={customPrice}
                onChangeText={(t) => setCustomPrice(t.replace(/[^0-9]/g, ""))}
              />
            )}

            <Text className="text-[13px] text-gray-600 mb-1.5">
              Jumlah produk terjual (unit)
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
              placeholder="Contoh: 50"
              keyboardType="numeric"
              value={soldUnits}
              onChangeText={(t) => setSoldUnits(t.replace(/[^0-9]/g, ""))}
            />

            <View className="mt-3 pt-3 border-t border-blue-200 gap-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-[13px] text-gray-600">
                  HPP per produk:
                </Text>
                <Text className="text-[13px] text-gray-900 font-semibold">
                  {formatRupiah(hppPerUnit)}
                </Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-[13px] text-gray-600">
                  Profit per produk:
                </Text>
                <Text className="text-[13px] text-green-600 font-semibold">
                  {formatRupiah(profitPerProduct)}
                </Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-[14px] text-gray-900 font-bold">
                  Total profit ({simulatedSold} unit):
                </Text>
                <Text className="text-[14px] text-gray-900 font-bold">
                  {formatRupiah(totalProfit)}
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-orange-50 rounded-xl p-4 border border-orange-100 mb-4">
            <Text className="text-sm font-bold text-orange-700 mb-1">
              🎯 Simulasi BEP / Balik Modal
            </Text>
            <Text className="text-xs text-orange-500 mb-3 leading-relaxed">
              Berapa unit yang harus terjual agar semua biaya produksi tertutup
              (balik modal).
            </Text>

            <View className="flex-row gap-3 my-3">
              <View className="flex-1 bg-white rounded-lg p-3 items-center border border-gray-200">
                <Text className="text-[11px] text-gray-500">
                  BEP (unit terjual)
                </Text>
                <Text className="text-lg font-extrabold text-orange-600 my-1">
                  {bepUnits}
                </Text>
                <Text className="text-[11px] text-gray-500">unit</Text>
              </View>
              <View className="flex-1 bg-white rounded-lg p-3 items-center border border-gray-200">
                <Text className="text-[11px] text-gray-500">BEP (omzet)</Text>
                <Text className="text-lg font-extrabold text-orange-600 my-1">
                  {formatRupiah(bepOmzet)}
                </Text>
                <Text className="text-[11px] text-gray-500">
                  total pendapatan
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between mt-4">
              <Text className="text-[13px] text-gray-600">
                Total biaya produksi:
              </Text>
              <Text className="text-[13px] text-gray-900 font-semibold">
                {formatRupiah(totalProductionCost)}
              </Text>
            </View>
            <View className="flex-row justify-between mt-1">
              <Text className="text-[13px] text-gray-600">
                Harga jual dipilih:
              </Text>
              <Text className="text-[13px] text-gray-900 font-semibold">
                {formatRupiah(currentSellingPrice)} / unit
              </Text>
            </View>
            <View className="flex-row justify-between mt-1">
              <Text className="text-[13px] text-gray-600">
                Dari {units} unit produk, BEP di:
              </Text>
              <Text className="text-[14px] text-gray-900 font-bold">
                {bepUnits} unit
              </Text>
            </View>
            <View className="flex-row justify-between mt-1">
              <Text className="text-[13px] text-gray-600">
                Sisa unit murni profit:
              </Text>
              <Text className="text-[14px] text-green-600 font-bold">
                {remainingUnitProfit} unit
              </Text>
            </View>
          </View>
        </View>
      )}
    </>
  );
}
