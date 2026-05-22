import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MODULES } from "../../constants/learningModules";

const EDUKASI_CATEGORIES = [
  {
    id: "1",
    title: "Microlearning",
    description: "Pelajari materi esensial akuntansi dan perpajakan.",
    icon: "📖",
    route: "/edukasi/semua",
    color: "bg-blue-50",
    iconBg: "bg-blue-100",
    textTarget: "text-blue-600",
  },
  {
    id: "2",
    title: "Case Simulation",
    description: "Simulasi kasus nyata untuk menguji pemahaman praktis Anda.",
    icon: "🎮",
    route: "/edukasi/case-simulation",
    color: "bg-green-50",
    iconBg: "bg-green-100",
    textTarget: "text-green-600",
  },
  {
    id: "3",
    title: "Tax Education",
    description:
      "Pemahaman lebih dalam mengenai peraturan dan perhitungan pajak.",
    icon: "🏛️",
    route: "/edukasi/tax-education",
    color: "bg-orange-50",
    iconBg: "bg-orange-100",
    textTarget: "text-orange-600",
  },
  {
    id: "4",
    title: "Contoh Laporan Keuangan",
    description:
      "Belajar dan melihat berbagai contoh laporan keuangan yang penting.",
    icon: "📄",
    route: "/edukasi/contoh-laporan",
    color: "bg-teal-50",
    iconBg: "bg-teal-100",
    textTarget: "text-teal-600",
  },
];

export default function EdukasiScreen() {
  const router = useRouter();

  const completedModules = MODULES.filter((m) => m.progress === 100).length;
  const totalModules = MODULES.length;
  const overallProgress = Math.round(
    MODULES.reduce((sum, m) => sum + m.progress, 0) / totalModules,
  );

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
              Edukasi
            </Text>
            <Text className="text-sm text-gray-500 mt-1 leading-5">
              Pelajari Akuntansi dan Perpajakan Dengan Mudah dan Menyenangkan
            </Text>
          </View>
        </View>

        {/* Progress Overview Card */}
        <View className="mx-5 mt-4 bg-blue-600 rounded-2xl p-5 shadow-lg shadow-blue-600/50 flex-col gap-3">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-sm font-bold text-white">
                Progress Keseluruhan
              </Text>
              <Text className="text-xs text-white/70 mt-1">
                {completedModules}/{totalModules} modul selesai
              </Text>
            </View>
            <Text className="text-3xl font-extrabold text-white">
              {overallProgress}%
            </Text>
          </View>
          <View className="h-2 bg-white/25 rounded-full overflow-hidden">
            <View
              className="h-2 bg-white rounded-full"
              style={{ width: `${overallProgress}%` }}
            />
          </View>
        </View>

        {/* Section Title */}
        <View className="flex-row justify-between items-center px-5 pt-6 pb-3">
          <Text className="text-lg font-bold text-gray-900">
            Kategori Edukasi
          </Text>
        </View>

        {/* Categories Grid */}
        <View className="px-5 gap-3 pb-4">
          {EDUKASI_CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              className={`${category.color} w-full rounded-2xl p-4 flex-row items-center gap-4 border border-white/50 shadow-sm ${!category.route ? "opacity-60" : ""}`}
              activeOpacity={category.route ? 0.75 : 1}
              onPress={() =>
                category.route && router.push(category.route as any)
              }
            >
              <View
                className={`${category.iconBg} w-14 h-14 rounded-2xl justify-center items-center`}
              >
                <Text className="text-3xl">{category.icon}</Text>
              </View>

              <View className="flex-1 justify-center">
                <Text
                  className={`${category.textTarget} text-base font-bold mb-0.5`}
                >
                  {category.title}
                </Text>
                <Text
                  className={`${category.textTarget} opacity-80 text-xs leading-snug`}
                >
                  {category.description}
                </Text>
              </View>

              <View className="justify-center items-end ml-1">
                {category.route ? (
                  <View className="bg-white/60 p-2 rounded-full">
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color="#2563EB"
                    />
                  </View>
                ) : (
                  <View className="bg-black/5 px-2 py-1 rounded-lg flex-row items-center gap-1">
                    <Ionicons name="time-outline" size={12} color="#6B7280" />
                    <Text className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Hadir
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
