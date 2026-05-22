import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SetupProfileScreen() {
  const router = useRouter();

  const [namaUsaha, setNamaUsaha] = useState("");
  const [bidangUsaha, setBidangUsaha] = useState("");
  const [errors, setErrors] = useState<{
    namaUsaha?: string;
    bidangUsaha?: string;
  }>({});

  const handleContinue = () => {
    let newErrors: { namaUsaha?: string; bidangUsaha?: string } = {};

    if (!namaUsaha.trim()) newErrors.namaUsaha = "Nama usaha wajib diisi";
    if (!bidangUsaha.trim()) newErrors.bidangUsaha = "Bidang usaha wajib diisi";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      router.push("/(tabs)/edukasi");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow bg-white"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Illustration Header */}
          <View className="w-full h-[280px]">
            <Image
              source={require("../../assets/images/profilUsaha.jpeg")}
              style={{ width: "100%", height: "100%" }}
              resizeMode="contain"
            />
          </View>

          {/* Form */}
          <View className="flex-1 px-6 pt-4 pb-8 gap-4">
            <Text className="text-[28px] font-extrabold text-gray-900">
              Profil Usaha
            </Text>
            <Text className="text-sm text-gray-500 -mt-1.5 mb-2">
              Lengkapi data usaha Anda untuk memulai
            </Text>

            {/* Nama Usaha */}
            <View className="gap-1.5">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider">
                Nama Usaha
              </Text>
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-3.5 text-[15px] bg-gray-50 text-gray-900 ${errors.namaUsaha ? "border-red-500" : "border-gray-200"}`}
                placeholder="Nama Usaha"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="words"
                value={namaUsaha}
                onChangeText={(text) => {
                  setNamaUsaha(text);
                  if (errors.namaUsaha)
                    setErrors({ ...errors, namaUsaha: undefined });
                }}
              />
              {errors.namaUsaha ? (
                <Text className="text-red-500 text-xs mt-0.5 ml-1">
                  {errors.namaUsaha}
                </Text>
              ) : null}
            </View>

            {/* Bidang Usaha */}
            <View className="gap-1.5 mt-2">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider">
                Bidang Usaha
              </Text>
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-3.5 text-[15px] bg-gray-50 text-gray-900 ${errors.bidangUsaha ? "border-red-500" : "border-gray-200"}`}
                placeholder="Bidang Usaha"
                placeholderTextColor="#9CA3AF"
                value={bidangUsaha}
                onChangeText={(text) => {
                  setBidangUsaha(text);
                  if (errors.bidangUsaha)
                    setErrors({ ...errors, bidangUsaha: undefined });
                }}
              />
              <Text className="text-xs text-gray-400 mt-0.5">
                Contoh: Makanan dan Minuman, Jasa, dll.
              </Text>
              {errors.bidangUsaha ? (
                <Text className="text-red-500 text-xs mt-0.5 ml-1">
                  {errors.bidangUsaha}
                </Text>
              ) : null}
            </View>

            {/* Spacer */}
            <View className="flex-1 min-h-[32px]" />

            {/* Continue Button */}
            <TouchableOpacity
              className="bg-blue-600 py-4 rounded-full flex-row items-center justify-center gap-2 shadow-sm shadow-blue-600/30"
              onPress={handleContinue}
              activeOpacity={0.85}
            >
              <Text className="text-white text-base font-bold">
                Mulai Belajar
              </Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Skip for now */}
            <TouchableOpacity
              className="items-center py-2"
              onPress={() => router.push("/(tabs)/edukasi")}
            >
              <Text className="text-sm text-gray-400 font-medium">
                Lewati untuk sekarang
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
