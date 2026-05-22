import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input } from "../../components/ui";

export default function ProfilUsahaScreen() {
  const router = useRouter();

  // State for form fields (In a real app, this should fetch from context/API)
  const [namaUsaha, setNamaUsaha] = useState("");
  const [bidangUsaha, setBidangUsaha] = useState("");
  const [omzet, setOmzet] = useState("");
  const [alamat, setAlamat] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    setIsLoading(true);
    // Simulate save processing
    setTimeout(() => {
      setIsLoading(false);
      router.back();
    }, 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-4 pb-3 border-b border-gray-100">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="ml-3 text-lg font-bold text-gray-900">
          Profil Usaha
        </Text>
      </View>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow pt-6 pb-24 px-6"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Avatar / Icon Usaha */}
          <View className="items-center mb-8">
            <View className="w-24 h-24 rounded-full bg-blue-50 items-center justify-center border-4 border-white shadow-sm overflow-hidden mb-3">
              <Text className="text-4xl">🏪</Text>
            </View>
            <TouchableOpacity className="flex-row items-center gap-1.5 bg-gray-100 px-4 py-2 rounded-full">
              <Ionicons name="camera-outline" size={16} color="#4B5563" />
              <Text className="text-sm font-medium text-gray-600">
                Ubah Ikon
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form Content */}
          <View className="gap-4">
            <Input
              label="Nama Usaha"
              placeholder="Contoh: Kedai Kopi Senja"
              value={namaUsaha}
              onChangeText={setNamaUsaha}
            />

            <Input
              label="Bidang Usaha"
              placeholder="Contoh: Kuliner, Jasa, Retail..."
              value={bidangUsaha}
              onChangeText={setBidangUsaha}
            />

            <Input
              label="Estimasi Omzet Bulanan (Rp)"
              placeholder="Contoh: 15.000.000"
              keyboardType="numeric"
              value={omzet}
              onChangeText={(text) => {
                // Remove non-numeric characters for simple formatting
                const numeric = text.replace(/[^0-9]/g, "");
                // Format with dots
                const formatted = numeric.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                setOmzet(formatted);
              }}
            />

            <Input
              label="Alamat Usaha"
              placeholder="Masukkan alamat lengkap usaha..."
              value={alamat}
              onChangeText={setAlamat}
              multiline
              numberOfLines={3}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Floating Action Button for Saving */}
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100">
        <Button
          title={isLoading ? "Menyimpan..." : "Simpan Profil Profile"}
          onPress={handleSave}
          disabled={isLoading}
          className="rounded-full shadow-sm"
        />
      </View>
    </SafeAreaView>
  );
}
