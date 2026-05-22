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
import { PencatatanForm } from "../../components/umkm/PencatatanForm";
import { PencatatanList } from "../../components/umkm/PencatatanList";
import { usePencatatanKeuangan } from "../../hooks/usePencatatanKeuangan";

export default function PencatatanKeuanganScreen() {
  const router = useRouter();
  const pencatatan = usePencatatanKeuangan();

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
                Pencatatan Keuangan UMKM
              </Text>
            </View>
          </View>

          {/* Guidelines */}
          <View className="bg-blue-50 border border-blue-100 rounded-lg p-4 m-4">
            <Text className="text-sm font-bold text-blue-800 mb-2">
              Buku Kas Usaha
            </Text>
            <Text className="text-xs text-blue-900 leading-relaxed">
              Disiplin mencatat pemasukan dan pengeluaran setiap hari adalah
              kunci utama untuk mengetahui kondisi kesehatan finansial bisnis
              Anda. Pastikan tidak ada transaksi yang terlewat!
            </Text>
          </View>

          <PencatatanList pencatatan={pencatatan} />
          <PencatatanForm pencatatan={pencatatan} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
