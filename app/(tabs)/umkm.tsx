import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TOOLS = [
  {
    id: "1",
    title: "Kalkulator HPP",
    description:
      "Hitung Harga Pokok Produksi usaha Anda dengan mudah dan akurat.",
    icon: "🧮",
    route: "/umkm/kalkulator-hpp",
    color: "bg-blue-50",
    iconBg: "bg-blue-100",
    textTarget: "text-blue-600",
  },
  {
    id: "2",
    title: "Pencatatan Keuangan",
    description: "Catat pemasukan & pengeluaran harian bisnis Anda.",
    icon: "📊",
    route: "/umkm/pencatatan-keuangan",
    color: "bg-green-50",
    iconBg: "bg-green-100",
    textTarget: "text-green-600",
  },
  {
    id: "5",
    title: "Hitung Pajak UMKM",
    description: "Estimasi PPh Final 0.5% berdasarkan omzet bisnis Anda.",
    icon: "🏛️",
    route: "/umkm/hitung-pajak",
    color: "bg-rose-50",
    iconBg: "bg-rose-100",
    textTarget: "text-rose-600",
  },
];

export default function UMKMScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        {/* Header */}
        <View className="flex-row justify-between items-start px-5 pt-5 pb-4 bg-white">
          <View>
            <Text className="text-3xl font-extrabold text-gray-900 tracking-tight">
              UMKM
            </Text>
            <Text className="text-sm text-gray-500 mt-1 leading-5">
              Kelola Keuangan Bisnis dan Buat Usahamu Berkembang
            </Text>
          </View>
        </View>

        {/* Business Profile Card */}
        <TouchableOpacity
          className="mx-5 mt-4 bg-white rounded-2xl p-4 flex-row items-center gap-3 border border-gray-200 shadow-sm"
          onPress={() => router.push("/umkm/profil-usaha")}
          activeOpacity={0.7}
        >
          <View className="w-14 h-14 rounded-xl bg-blue-50 justify-center items-center">
            <Text className="text-3xl">🏪</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-gray-900">
              Nama Usaha
            </Text>
            <Text className="text-xs text-gray-400 mt-0.5">
              Bidang Usaha · Tambahkan profil usaha
            </Text>
          </View>
          <View className="w-8 h-8 rounded-full bg-blue-50 justify-center items-center">
            <Ionicons name="pencil-outline" size={16} color="#2563EB" />
          </View>
        </TouchableOpacity>

        {/* Ringkasan Keuangan (Visualisasi Grafik) */}
        <View className="mx-5 mt-5 bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-base font-bold text-gray-900">
              Ringkasan Bulan Ini
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/umkm/pencatatan-keuangan")}
            >
              <Text className="text-sm font-semibold text-blue-600">
                Detail
              </Text>
            </TouchableOpacity>
          </View>

          {/* Bar Chart Visual */}
          <View className="h-4 bg-gray-100 rounded-full flex-row overflow-hidden mb-4">
            <View className="bg-green-500 h-full" style={{ width: "64%" }} />
            <View className="bg-rose-500 h-full" style={{ width: "36%" }} />
          </View>

          {/* Legend & Stats */}
          <View className="flex-row justify-between">
            <View>
              <View className="flex-row items-center gap-1.5 mb-1">
                <View className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <Text className="text-xs text-gray-500 font-medium">
                  Pemasukan (64%)
                </Text>
              </View>
              <Text className="text-sm font-bold text-gray-900">
                Rp 15.000.000
              </Text>
            </View>

            <View className="items-end">
              <View className="flex-row items-center gap-1.5 mb-1">
                <View className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <Text className="text-xs text-gray-500 font-medium">
                  Pengeluaran (36%)
                </Text>
              </View>
              <Text className="text-sm font-bold text-gray-900">
                Rp 8.500.000
              </Text>
            </View>
          </View>
        </View>

        {/* Tools Section */}
        <View className="flex-row justify-between items-center px-5 pt-6 pb-3">
          <Text className="text-lg font-bold text-gray-900">
            Alat Bantu Keuangan
          </Text>
        </View>

        {/* Tools Grid */}
        <View className="px-5 flex-row flex-wrap justify-between">
          {TOOLS.map((tool) => (
            <TouchableOpacity
              key={tool.id}
              className={`${tool.color} w-[48%] rounded-2xl p-4 mb-4`}
              activeOpacity={0.75}
              onPress={() => tool.route && router.push(tool.route as any)}
            >
              <View
                className={`${tool.iconBg} w-10 h-10 rounded-xl justify-center items-center mb-3`}
              >
                <Text className="text-xl">{tool.icon}</Text>
              </View>
              <Text
                className={`${tool.textTarget} text-sm font-bold leading-tight mb-1`}
              >
                {tool.title}
              </Text>
              <Text
                className={`${tool.textTarget} opacity-70 text-[10px] leading-4 mb-3`}
                numberOfLines={3}
              >
                {tool.description}
              </Text>
              <View className="mt-auto">
                <Text
                  className={`${tool.textTarget} font-extrabold text-[11px] uppercase tracking-wider`}
                >
                  Buka →
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Tip */}
        <View className="mx-5 bg-amber-50 rounded-xl p-4 flex-row items-start gap-3 border border-amber-100">
          <Ionicons name="bulb-outline" size={20} color="#D97706" />
          <Text className="flex-1 text-xs text-amber-800 leading-5">
            💡 <Text className="font-bold">Tips:</Text> Catat transaksi setiap
            hari untuk laporan keuangan yang lebih akurat.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
