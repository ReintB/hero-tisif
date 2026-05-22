import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KalkulatorForm } from "../../components/umkm/KalkulatorForm";
import { KalkulatorResults } from "../../components/umkm/KalkulatorResults";
import { useKalkulatorHPP } from "../../hooks/useKalkulatorHPP";

// Utility for formatting currency
const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

export default function KalkulatorHppScreen() {
  const router = useRouter();
  const kalkulator = useKalkulatorHPP();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-10"
        >
          {/* Header */}
          <View className="flex-row items-center px-4 py-3.5 bg-white border-b border-gray-200">
            <TouchableOpacity
              onPress={() => router.back()}
              className="p-1 mr-2"
            >
              <Ionicons name="arrow-back" size={24} color="#111827" />
            </TouchableOpacity>
            <View className="flex-1 flex-row items-center">
              <Text className="text-lg font-bold text-gray-900 ml-1">Hitung HPP</Text>
            </View>
          </View>

          {/* Guidelines */}
          <View className="bg-amber-50 border border-amber-100 rounded-lg p-4 m-4">
            <Text className="text-sm font-bold text-amber-700 mb-2">
              Panduan Mudah Menghitung HPP
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              1. Bahan yang Dibeli: Masukkan seluruh biaya belanja bahan resep
              di pasar.
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              2. Biaya Tenaga Kerja: Upah pembuatan per 1 unit porsi.
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              3. Biaya Overhead: Biaya gas, sewa, dan listrik per 1 porsi.
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              4. Jumlah Produk: Hasil unit yang bisa dibuat dari sekali
              pembuatan.
            </Text>
          </View>

          <KalkulatorForm kalkulator={kalkulator} />
          <KalkulatorResults kalkulator={kalkulator} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
