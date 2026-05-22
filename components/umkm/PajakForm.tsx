import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useKalkulatorPajak } from "../../hooks/useKalkulatorPajak";
import { formatNumberInput, parseNumberInput } from "../../utils/currency";

type PajakKalkulatorData = ReturnType<typeof useKalkulatorPajak>;

export function PajakForm({ kalkulator }: { kalkulator: PajakKalkulatorData }) {
  const {
    state: { omzet, setOmzet, periode, setPeriode, tarif, setTarif, error },
    actions: { handleCalculate, handleReset },
  } = kalkulator;

  return (
    <>
      <View className="items-center my-3">
        <Text className="text-lg font-bold text-gray-900">
          Input Data Pendapatan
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
        <Text className="text-base font-bold text-gray-900 mb-3">
          Total Omzet / Pendapatan Kotor
        </Text>
        <Text className="text-[13px] text-gray-600 mb-1.5">
          Masukkan total uang masuk (Rp)
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900"
          placeholder="Contoh: 15.000.000"
          keyboardType="numeric"
          value={formatNumberInput(omzet)}
          onChangeText={(t) => setOmzet(parseNumberInput(t))}
        />
        <Text className="text-[11px] text-gray-500 mt-1.5 italic">
          Omzet adalah total penjualan kotor Anda sebelum dikurangi biaya
          operasional, gaji, dan Modal/HPP.
        </Text>
      </View>

      <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
        <Text className="text-base font-bold text-gray-900 mb-3">
          Pengaturan Pajak
        </Text>

        <Text className="text-[13px] text-gray-600 mb-1.5">
          Periode Perhitungan
        </Text>
        <View className="flex-row gap-2 mb-4">
          <TouchableOpacity
            className={`flex-1 py-2.5 rounded-lg border ${periode === "Bulan" ? "bg-blue-50 border-blue-500" : "bg-white border-gray-300"}`}
            onPress={() => setPeriode("Bulan")}
          >
            <Text
              className={`text-center text-sm font-semibold ${periode === "Bulan" ? "text-blue-700" : "text-gray-600"}`}
            >
              Bulan
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-2.5 rounded-lg border ${periode === "Tahun" ? "bg-blue-50 border-blue-500" : "bg-white border-gray-300"}`}
            onPress={() => setPeriode("Tahun")}
          >
            <Text
              className={`text-center text-sm font-semibold ${periode === "Tahun" ? "text-blue-700" : "text-gray-600"}`}
            >
              Tahun
            </Text>
          </TouchableOpacity>
        </View>

        <Text className="text-[13px] text-gray-600 mb-1.5">
          Tarif Pajak UMKM (%)
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-gray-50 text-gray-900"
          placeholder="0.5"
          keyboardType="numeric"
          value={tarif}
          onChangeText={(t) => setTarif(t.replace(/[^0-9.]/g, ""))}
        />
        <Text className="text-[11px] text-gray-500 mt-1.5 italic">
          Berdasarkan PP No. 55 Tahun 2022 (Sebelumnya PP No. 23 Tahun 2018),
          PPh Final UMKM adalah 0,5% bagi omzet tertentu.
        </Text>
      </View>

      <View className="flex-row mx-4 mt-2 gap-3">
        <TouchableOpacity
          className="bg-red-50 border border-red-200 px-4 py-3.5 rounded-xl justify-center items-center"
          onPress={handleReset}
        >
          <Ionicons name="refresh-outline" size={24} color="#DC2626" />
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 flex-row bg-blue-600 py-3.5 rounded-xl justify-center items-center"
          onPress={handleCalculate}
        >
          <Ionicons
            name="calculator-outline"
            size={20}
            color="#fff"
            className="mr-2"
          />
          <Text className="text-white text-base font-bold">Hitung Pajak</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
