import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input } from "../../components/ui";

export default function LoginScreen() {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  const handleLogin = () => {
    let newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!password) {
      newErrors.password = "Kata sandi wajib diisi";
    } else if (password.length < 6) {
      newErrors.password = "Kata sandi minimal 6 karakter";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      router.push("/auth/setup-profile");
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
          {/* Hero Illustration Header */}
          <View className="w-full h-[280px]">
            <Image
              source={require("../../assets/images/selamatDatang.jpeg")}
              style={{ width: "100%", height: "100%" }}
              resizeMode="contain"
            />
          </View>

          {/* Form Content */}
          <View className="flex-1 px-6 pt-4 pb-6 gap-3">
            <Text className="text-[28px] font-extrabold text-gray-900 mb-2">
              Selamat Datang!
            </Text>

            {/* Email Input */}
            <Input
              placeholder="Alamat Email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              error={errors.email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
            />

            {/* Password Input */}
            <Input
              placeholder="Kata Sandi"
              isPassword
              value={password}
              error={errors.password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password)
                  setErrors({ ...errors, password: undefined });
              }}
            />

            {/* Forgot Password */}
            <TouchableOpacity
              className="self-start mt-1"
              onPress={() => router.push("/auth/forgot-password")}
            >
              <Text className="text-sm font-medium text-blue-600">
                Lupa kata sandi?
              </Text>
            </TouchableOpacity>

            {/* Login Button */}
            <Button
              title="Masuk"
              onPress={handleLogin}
              className="mt-3 rounded-full"
            />

            {/* Register Link */}
            <View className="flex-row justify-center items-center mt-2">
              <Text className="text-sm text-gray-500">Belum punya akun? </Text>
              <TouchableOpacity onPress={() => router.push("/auth/register")}>
                <Text className="text-sm font-semibold text-blue-600">
                  Daftar sekarang
                </Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View className="flex-row items-center gap-3 my-2">
              <View className="flex-1 h-[1px] bg-gray-200" />
            </View>

            {/* Guest Mode */}
            <TouchableOpacity
              className="items-center py-2 mt-1"
              onPress={() => router.push("/(tabs)/edukasi")}
            >
              <Text className="text-sm text-gray-400 font-medium">
                Belajar (Mode Tamu)
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
