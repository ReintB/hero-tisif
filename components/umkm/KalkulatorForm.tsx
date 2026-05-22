import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { KalkulatorHPPData } from "../../hooks/useKalkulatorHPP";
import {
    formatNumberInput,
    formatRupiah,
    parseNumberInput,
} from "../../utils/currency";

export function KalkulatorForm({
  kalkulator,
}: {
  kalkulator: KalkulatorHPPData;
}) {
  const {
    state: {
      productName,
      setProductName,
      materials,
      laborCost,
      setLaborCost,
      overheadCost,
      setOverheadCost,
      producedUnits,
      setProducedUnits,
      error,
    },
    actions: {
      addMaterial,
      removeMaterial,
      updateMaterial,
      handleCalculate,
      handleReset,
      handleExample,
    },
    computed: { totalMaterialPurchase },
  } = kalkulator;

  return (
    <>
      <View className="items-center my-3">
        <Text className="text-lg font-bold text-gray-900">
          Input Data Produk
        </Text>
      </View>

      {error ? (
        <View className="bg-red-50 p-3 mx-4 mb-4 rounded-lg flex-row items-center border border-red-200">
          <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
          <Text className="text-red-700 font-medium ml-2 text-[13px] flex-1">
            {error}
          </Text>
        </View>
      ) : null}

      <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
        <Text className="text-base font-semibold text-gray-700 mb-3">
          Informasi Produk
        </Text>
        <Text className="text-[13px] text-gray-600 mb-1.5">Nama Produk</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
          placeholder="Contoh: Es Teh, Nasi Goreng, Bakso"
          value={productName}
          onChangeText={setProductName}
        />
      </View>

      <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
        <View className="flex-row items-center mb-3">
          <Ionicons name="cart-outline" size={20} color="#6B7280" />
          <Text className="text-base font-bold text-gray-900 ml-1">
            Bahan yang Dibeli
          </Text>
        </View>

        {materials.map((item) => (
          <View key={item.id} className="flex-row items-center mb-3 gap-3">
            <View className="flex-1">
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
                placeholder="Nama Bahan (Gula pasir)"
                value={item.name}
                onChangeText={(text) => updateMaterial(item.id, "name", text)}
              />
              <View className="flex-row gap-2 mt-2">
                <TextInput
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
                  placeholder="Satuan (1kg)"
                  value={item.unit}
                  onChangeText={(text) => updateMaterial(item.id, "unit", text)}
                />
                <TextInput
                  className="flex-[1.5] border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
                  placeholder="Harga Rp"
                  keyboardType="numeric"
                  value={formatNumberInput(item.price)}
                  onChangeText={(text) =>
                    updateMaterial(item.id, "price", parseNumberInput(text))
                  }
                />
              </View>
            </View>
            {materials.length > 1 && (
              <TouchableOpacity
                onPress={() => removeMaterial(item.id)}
                className="p-2"
              >
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            )}
          </View>
        ))}

        <TouchableOpacity
          className="flex-row items-center bg-blue-600 self-start px-3 py-2 rounded-lg mt-1 gap-1"
          onPress={addMaterial}
        >
          <Ionicons name="add" size={18} color="#fff" />
          <Text className="text-white text-[13px] font-semibold">
            Tambah Bahan
          </Text>
        </TouchableOpacity>

        <View className="flex-row justify-between bg-blue-50 p-3 rounded-lg mt-4">
          <Text className="text-sm font-medium text-blue-800">
            Total Pembelian Bahan:
          </Text>
          <Text className="text-sm font-bold text-blue-900">
            {formatRupiah(totalMaterialPurchase)}
          </Text>
        </View>
      </View>

      <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
        <Text className="text-base font-bold text-gray-900 mb-3">
          Biaya Operasional
        </Text>
        <Text className="text-[13px] text-gray-600 mb-1.5">
          Biaya Tenaga Kerja Total (Rp)
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
          placeholder="Contoh: 50.000"
          keyboardType="numeric"
          value={formatNumberInput(laborCost)}
          onChangeText={(t) => setLaborCost(parseNumberInput(t))}
        />
        <Text className="text-[11px] text-gray-500 mt-1.5 italic">
          Cara hitung: Total biaya tenaga kerja untuk proses produksi ini.
        </Text>

        <Text className="text-[13px] text-gray-600 mb-1.5 mt-4">
          Biaya Overhead Total (Rp)
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
          placeholder="Contoh: 30.000"
          keyboardType="numeric"
          value={formatNumberInput(overheadCost)}
          onChangeText={(t) => setOverheadCost(parseNumberInput(t))}
        />
        <Text className="text-[11px] text-gray-500 mt-1.5 italic">
          Cara hitung: Total biaya overhead (listrik, gas, air) untuk produksi
          ini.
        </Text>
      </View>

      <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
        <Text className="text-base font-bold text-gray-900 mb-3">
          Jumlah Produk yang Dihasilkan
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
          placeholder="Contoh: 100"
          keyboardType="numeric"
          value={formatNumberInput(producedUnits)}
          onChangeText={(t) => setProducedUnits(parseNumberInput(t))}
        />
      </View>

      <View className="flex-row mx-4 mt-2 gap-3">
        <TouchableOpacity
          className="bg-red-50 border border-red-200 px-4 py-3.5 rounded-xl justify-center items-center"
          onPress={handleReset}
        >
          <Ionicons name="refresh-outline" size={20} color="#DC2626" />
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 flex-row bg-blue-50 border border-blue-200 py-3.5 rounded-xl justify-center items-center"
          onPress={handleExample}
        >
          <Ionicons
            name="document-text-outline"
            size={20}
            color="#2563EB"
            className="mr-1.5"
          />
          <Text className="text-blue-600 text-base font-bold">Contoh</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-[2] flex-row bg-blue-600 py-3.5 rounded-xl justify-center items-center"
          onPress={handleCalculate}
        >
          <Ionicons
            name="calculator-outline"
            size={20}
            color="#fff"
            className="mr-2"
          />
          <Text className="text-white text-base font-bold">Hitung HPP</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
