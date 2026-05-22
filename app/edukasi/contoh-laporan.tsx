import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { REPORT_MODULES } from "../../constants/reportModules";

export default function ContohLaporanScreen() {
  const router = useRouter();

  const handleModulePress = (module: any) => {
    if (module.locked) return;
    router.push(`/edukasi/${module.id}` as any);
  };

  const completedModules = REPORT_MODULES.filter(
    (m) => m.progress === 100,
  ).length;
  const totalModules = REPORT_MODULES.length;
  const overallProgress = Math.round(
    REPORT_MODULES.reduce((sum, m) => sum + m.progress, 0) / totalModules,
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top", "bottom"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3.5 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-1 mr-2">
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <View className="flex-1 flex-row items-center">
          <Text className="text-lg font-bold text-gray-900 ml-1">
            Contoh Laporan Keuangan
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        {/* Progress Overview Card */}
        <View className="mx-5 mt-4 bg-teal-600 rounded-2xl p-5 shadow-lg shadow-teal-600/50 flex-col gap-3">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-sm font-bold text-white">
                Progress Membaca
              </Text>
              <Text className="text-xs text-white/70 mt-1">
                {completedModules}/{totalModules} draft dibaca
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

        <View className="px-5 pt-6 pb-3">
          <Text className="text-lg font-bold text-gray-900">
            Daftar Modul Laporan
          </Text>
          <Text className="text-sm text-gray-500 mt-1">
            Pelajari berbagai bentuk dan susunan pelaporan
          </Text>
        </View>

        {/* Module Cards */}
        <View className="px-5 gap-3">
          {REPORT_MODULES.map((module) => (
            <TouchableOpacity
              key={module.id}
              className={`bg-white rounded-2xl p-4 flex-row items-center gap-3 shadow-sm border border-gray-100 ${module.locked ? "opacity-60 bg-gray-50" : ""}`}
              activeOpacity={module.locked ? 1 : 0.75}
              onPress={() => handleModulePress(module)}
            >
              {/* Card Left */}
              <View className="w-12 h-12 rounded-xl bg-teal-50 justify-center items-center">
                <Text className="text-2xl">{module.icon || "📄"}</Text>
              </View>

              {/* Card Content */}
              <View className="flex-1 gap-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    {module.chapter || `Bab ${module.id}`}
                  </Text>
                  {module.tag && (
                    <View
                      className="px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: module.tagColor || "#CCFBF1" }}
                    >
                      <Text
                        className="text-[10px] font-bold"
                        style={{ color: module.tagTextColor || "#0F766E" }}
                      >
                        {module.tag}
                      </Text>
                    </View>
                  )}
                </View>
                <Text className="text-base font-bold text-gray-900">
                  {module.title}
                </Text>
                <Text className="text-xs text-gray-500" numberOfLines={2}>
                  {module.description}
                </Text>
              </View>

              {/* Card Right */}
              <View className="items-end gap-2">
                <View
                  className="w-10 h-10 rounded-full border-4 items-center justify-center"
                  style={{
                    borderColor: module.locked
                      ? "#F3F4F6"
                      : module.progress === 100
                        ? "#10B981"
                        : "#E5E7EB",
                  }}
                >
                  {module.locked ? (
                    <Ionicons name="lock-closed" size={16} color="#9CA3AF" />
                  ) : module.progress === 100 ? (
                    <Ionicons name="checkmark" size={18} color="#10B981" />
                  ) : (
                    <Text className="text-xs font-bold text-gray-600">
                      {module.progress}%
                    </Text>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
