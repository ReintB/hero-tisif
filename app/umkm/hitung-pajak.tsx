import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PajakForm } from "../../components/umkm/PajakForm";
import { PajakResults } from "../../components/umkm/PajakResults";
import { useKalkulatorPajak } from "../../hooks/useKalkulatorPajak";

export default function HitungPajakScreen() {
  const router = useRouter();
  const kalkulator = useKalkulatorPajak();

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
              <Text className="text-lg font-bold text-gray-900 ml-1">
                Kalkulator Pajak UMKM
              </Text>
            </View>
          </View>

          {/* Guidelines */}
          <View className="bg-amber-50 border border-amber-100 rounded-lg p-4 m-4">
            <Text className="text-sm font-bold text-amber-700 mb-2">
              Panduan Pajak UMKM
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              1. PPh Final UMKM dikenakan tarif sebesar 0,5% dari total omzet.
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              2. Omzet merupakan total semua penjualan/pendapatan kotor sebelum
              dipotong oleh biaya produksi atau operasional.
            </Text>
            <Text className="text-xs text-amber-900 mb-1 leading-relaxed">
              3. Berdasarkan UU HPP, jika total omzet belum melebihi Rp500 juta
              dalam satu tahun, maka bebas pajak.
            </Text>
          </View>

          <PajakForm kalkulator={kalkulator} />
          <PajakResults kalkulator={kalkulator} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
