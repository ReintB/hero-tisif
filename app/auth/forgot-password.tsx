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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleResetPassword = () => {
    if (!email.trim()) {
      setError("Email wajib diisi");
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Format email tidak valid");
      return;
    }

    setError(undefined);
    // Simulate API call for reset password
    setIsSuccess(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="px-6 pt-6 pb-2">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center -ml-2"
            >
              <Ionicons name="arrow-back" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* Form Content */}
          <View className="flex-1 px-6 pt-4 pb-6 gap-3">
            <Text className="text-[28px] font-extrabold text-gray-900 mb-2">
              Lupa Kata Sandi
            </Text>

            <Text className="text-gray-500 mb-4 leading-6">
              Masukkan alamat email yang terdaftar pada akun Anda. Kami akan
              mengirimkan instruksi untuk mengatur ulang kata sandi.
            </Text>

            {isSuccess ? (
              <View className="bg-green-50 p-4 rounded-xl mt-2 mb-4 flex-row items-center gap-3 border border-green-100">
                <Ionicons name="checkmark-circle" size={24} color="#16a34a" />
                <Text className="text-green-700 flex-1 leading-5">
                  Tautan atur ulang kata sandi telah dikirim ke email Anda.
                  Silakan periksa kotak masuk atau folder spam.
                </Text>
              </View>
            ) : (
              <>
                {/* Email Input */}
                <Input
                  placeholder="Alamat Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  error={error}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (error) setError(undefined);
                  }}
                />

                {/* Reset Button */}
                <Button
                  title="Kirim Instruksi"
                  onPress={handleResetPassword}
                  className="mt-3 rounded-full"
                />
              </>
            )}

            {/* Back to Login Link */}
            <View className="flex-row justify-center items-center mt-6">
              <Text className="text-sm text-gray-500">
                Ingat kata sandi Anda?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/auth/login")}>
                <Text className="text-sm font-semibold text-blue-600">
                  Masuk di sini
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
