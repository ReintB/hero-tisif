import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const router = useRouter();

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  // UI State
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [errors, setErrors] = useState<any>({});

  // Modal State
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleRegister = () => {
    let newErrors: any = {};

    if (!name.trim()) newErrors.name = "Nama lengkap wajib diisi";
    if (!email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!whatsapp.trim()) {
      newErrors.whatsapp = "Nomor WhatsApp wajib diisi";
    } else if (!/^[0-9]{9,15}$/.test(whatsapp.replace(/\D/g, ""))) {
      newErrors.whatsapp = "Nomor WhatsApp tidak valid";
    }

    if (password.length < 6)
      newErrors.password = "Kata sandi minimal 6 karakter";
    if (!confirmPassword)
      newErrors.confirmPassword = "Konfirmasi kata sandi wajib diisi";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Kata sandi tidak cocok";

    if (!agreed) newErrors.agreed = "Anda harus menyetujui Syarat & Ketentuan";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (agreed) {
        // Lanjutkan ke setup profile jika sukses validasi
        router.push("/auth/setup-profile");
      }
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
          contentContainerClassName="flex-grow pb-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity className="px-6 py-4" onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>

          <View className="flex-1 px-6 pt-2 gap-4">
            <Text className="text-[28px] font-extrabold text-gray-900 mb-1">
              Daftar
            </Text>
            <Text className="text-[15px] text-gray-500 mb-4">
              Buat akun UMKM Anda untuk memulai
            </Text>

            {/* Name Input */}
            <View className="w-full mb-1">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider mb-2">
                Nama Lengkap
              </Text>
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-3.5 text-[15px] bg-gray-50 text-gray-900 ${errors.name ? "border-red-500" : "border-gray-200"}`}
                placeholder="Nama lengkap Anda"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="words"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setErrors({ ...errors, name: undefined });
                }}
              />
              {errors.name && (
                <Text className="text-red-500 text-xs mt-1.5 ml-1">
                  {errors.name}
                </Text>
              )}
            </View>

            {/* Email Input */}
            <View className="w-full mb-1">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider mb-2">
                Alamat Email
              </Text>
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-3.5 text-[15px] bg-gray-50 text-gray-900 ${errors.email ? "border-red-500" : "border-gray-200"}`}
                placeholder="nama@email.com"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setErrors({ ...errors, email: null });
                }}
              />
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1.5 ml-1">
                  {errors.email}
                </Text>
              )}
            </View>

            {/* WhatsApp Input */}
            <View className="w-full mb-1">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider mb-2">
                Nomor WhatsApp
              </Text>
              <TextInput
                className={`border-[1.5px] rounded-xl px-4 py-3.5 text-[15px] bg-gray-50 text-gray-900 ${errors.whatsapp ? "border-red-500" : "border-gray-200"}`}
                placeholder="Contoh: 081234567890"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                value={whatsapp}
                onChangeText={(text) => {
                  setWhatsapp(text);
                  setErrors({ ...errors, whatsapp: null });
                }}
              />
              {errors.whatsapp && (
                <Text className="text-red-500 text-xs mt-1.5 ml-1">
                  {errors.whatsapp}
                </Text>
              )}
            </View>

            {/* Password Input */}
            <View className="w-full mb-1">
              <Text className="text-[13px] font-semibold text-gray-700 tracking-wider mb-2">
                Kata Sandi
              </Text>
              <View
                className={`flex-row items-center border-[1.5px] rounded-xl bg-gray-50 ${errors.password ? "border-red-500" : "border-gray-200"}`}
              >
                <TextInput
                  className="flex-1 px-4 py-3.5 text-[15px] text-gray-900 bg-transparent"
                  placeholder="Buat kata sandi"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!passwordVisible}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setErrors({ ...errors, password: null });
                  }}
                />
                <TouchableOpacity
                  className="px-3.5 py-3.5"
                  onPress={() => setPasswordVisible(!passwordVisible)}
                >
                  <Ionicons
                    name={passwordVisible ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1.5 ml-1">
                  {errors.password}
                </Text>
              )}
            </View>

            {/* Confirm Password Input */}
            <View className="w-full mb-2">
              <View
                className={`flex-row items-center border-[1.5px] rounded-xl bg-gray-50 ${errors.confirmPassword ? "border-red-500" : "border-gray-200"}`}
              >
                <TextInput
                  className="flex-1 px-4 py-3.5 text-[15px] text-gray-900 bg-transparent"
                  placeholder="Konfirmasi kata sandi"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!confirmPasswordVisible}
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setErrors({ ...errors, confirmPassword: null });
                  }}
                />
                <TouchableOpacity
                  className="px-3.5 py-3.5"
                  onPress={() =>
                    setConfirmPasswordVisible(!confirmPasswordVisible)
                  }
                >
                  <Ionicons
                    name={
                      confirmPasswordVisible ? "eye-outline" : "eye-off-outline"
                    }
                    size={20}
                    color="#9CA3AF"
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword && (
                <Text className="text-red-500 text-xs mt-1.5 ml-1">
                  {errors.confirmPassword}
                </Text>
              )}
            </View>

            {/* Terms & Conditions Checkbox */}
            <View className="mt-2">
              <View className="flex-row items-start">
                <TouchableOpacity
                  onPress={() => {
                    setAgreed(!agreed);
                    setErrors({ ...errors, agreed: null });
                  }}
                  activeOpacity={0.7}
                  className={`w-5 h-5 rounded border-[1.5px] items-center justify-center mr-3 mt-0.5 ${agreed ? "bg-blue-600 border-blue-600" : errors.agreed ? "border-red-500" : "border-gray-300"}`}
                >
                  {agreed && (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
                <Text className="text-[13px] text-gray-600 flex-1 leading-5">
                  Saya telah membaca dan setuju dengan{" "}
                  <Text
                    className="text-blue-600 font-semibold"
                    onPress={() => setShowTerms(true)}
                  >
                    Syarat & Ketentuan
                  </Text>{" "}
                  dan{" "}
                  <Text
                    className="text-blue-600 font-semibold"
                    onPress={() => setShowPrivacy(true)}
                  >
                    Kebijakan Privasi
                  </Text>
                  .
                </Text>
              </View>
              {errors.agreed && (
                <Text className="text-red-500 text-xs mt-1.5">
                  {errors.agreed}
                </Text>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              className="py-4 rounded-full items-center mt-6 bg-blue-600 shadow-sm shadow-blue-600/30"
              onPress={handleRegister}
              activeOpacity={0.85}
            >
              <Text className="text-white text-base font-bold tracking-wide">
                Daftar Sekarang
              </Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View className="flex-row justify-center items-center mt-4">
              <Text className="text-sm text-gray-600">Sudah punya akun? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-sm text-blue-600 font-bold">Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Terms Modal */}
      <Modal visible={showTerms} animationType="slide" transparent={true}>
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl min-h-[50%] p-6">
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Syarat & Ketentuan
            </Text>
            <ScrollView className="max-h-[300px] mb-6">
              <Text className="text-sm text-gray-600 leading-6">
                1. Pendahuluan{"\n"}
                Syarat dan ketentuan ini mengatur penggunaan layanaan aplikasi
                edukasi kami. Dengan mendaftar, Anda menyetujui seluruh
                ketentuan yang berlaku.
                {"\n\n"}2. Penggunaan Layanan{"\n"}
                Pengguna diharapkan menggunakan materi edukasi dengan bijak dan
                seluruh hak cipta materi diatur oleh tim developer.
                {"\n\n"}3. Kewajiban Pengguna{"\n"}
                Pengguna bertanggung jawab atas keamanan data akun
                masing-masing, tidak membagikan password kepada siapapun.
              </Text>
            </ScrollView>
            <TouchableOpacity
              className="bg-gray-900 py-3.5 rounded-xl items-center"
              onPress={() => setShowTerms(false)}
            >
              <Text className="text-white text-[15px] font-bold">Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Privacy Policy Modal */}
      <Modal visible={showPrivacy} animationType="slide" transparent={true}>
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl min-h-[50%] p-6">
            <Text className="text-xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi
            </Text>
            <ScrollView className="max-h-[300px] mb-6">
              <Text className="text-sm text-gray-600 leading-6">
                1. Pengumpulan Data{"\n"}
                Kami mengumpulkan data seperti nama, email, dan progres belajar
                pengguna untuk meningkatkan kualitas dan personalisasi layanan
                kami.
                {"\n\n"}2. Penggunaan Data{"\n"}
                Data yang dikumpulkan dijamin privasinya dan tidak akan
                diperjualbelikan kepada pihak ketiga tanpa persetujuan Anda.
                {"\n\n"}3. Keamanan Data{"\n"}
                Semua data Anda disimpan di dalam server yang terenkripsi dan
                dijaga keamanannya sesuai standard keamanan industri.
              </Text>
            </ScrollView>
            <TouchableOpacity
              className="bg-gray-900 py-3.5 rounded-xl items-center"
              onPress={() => setShowPrivacy(false)}
            >
              <Text className="text-white text-[15px] font-bold">Mengerti</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
