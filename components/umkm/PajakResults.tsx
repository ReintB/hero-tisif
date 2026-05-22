import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useKalkulatorPajak } from "../../hooks/useKalkulatorPajak";
import { formatRupiah } from "../../utils/currency";

type PajakKalkulatorData = ReturnType<typeof useKalkulatorPajak>;

export function PajakResults({
  kalkulator,
}: {
  kalkulator: PajakKalkulatorData;
}) {
  const {
    state: { calculated, periode, tarif },
    results: { omzetValue, totalPajak, sisaOmzet },
  } = kalkulator;

  if (!calculated) return null;

  return (
    <View className="mt-6 mx-4">
      <View className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-base font-bold text-gray-900">
            Rincian Pajak UMKM
          </Text>
          <TouchableOpacity className="bg-red-600 flex-row items-center px-3 py-1.5 rounded-lg gap-1">
            <Ionicons name="download-outline" size={16} color="#fff" />
            <Text className="text-white text-[11px] font-semibold">PDF</Text>
          </TouchableOpacity>
        </View>

        <View className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4">
          <Text className="text-xs text-blue-800 font-medium mb-1">
            Periode Perhitungan: <Text className="font-bold">{periode}</Text>
          </Text>
          <Text className="text-xs text-blue-800 font-medium">
            Tarif Pajak Dikenakan: <Text className="font-bold">{tarif}%</Text>
          </Text>
        </View>

        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-sm text-gray-600">
            Total Omzet / Pendapatan
          </Text>
          <Text className="text-sm font-semibold text-gray-900">
            {formatRupiah(omzetValue)}
          </Text>
        </View>

        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-sm text-gray-600">Tarif PPh Final UMKM</Text>
          <Text className="text-sm font-semibold text-gray-900">{tarif}%</Text>
        </View>

        <View className="h-[1px] bg-gray-200 mb-4" />

        <View className="bg-red-50 border border-red-100 rounded-xl p-4 items-center">
          <Text className="text-sm font-bold text-red-800 mb-1">
            Total Pajak yang Harus Dibayar
          </Text>
          <Text className="text-2xl font-extrabold text-red-600">
            {formatRupiah(totalPajak)}
          </Text>
          <Text className="text-[10px] text-red-500 mt-2 text-center opacity-80">
            (Disetorkan maksimal tanggal 15 bulan berikutnya)
          </Text>
        </View>

        <View className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <Text className="text-xs text-gray-600 mb-1 leading-relaxed">
            * Catatan: Untuk UMKM Pribadi, omzet hingga Rp 500.000.000 dalam
            setahun tidak dikenakan pajak berdasarkan UU HPP. Tarif ini berlaku
            setelah melebihi batas tersebut.
          </Text>
        </View>
      </View>
    </View>
  );
}
