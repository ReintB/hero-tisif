import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TAX_MODULES } from "../../constants/taxModules";

export default function TaxEducationScreen() {
  const router = useRouter();

  const handleModulePress = (module: any) => {
    if (module.locked) return;
    router.push(`/edukasi/${module.id}` as any);
  };

  const completedModules = TAX_MODULES.filter((m) => m.progress === 100).length;
  const totalModules = TAX_MODULES.length;
  const overallProgress = Math.round(
    TAX_MODULES.reduce((sum, m) => sum + m.progress, 0) / totalModules,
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
            Tax Education
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        {/* Progress Overview Card */}
        <View className="mx-5 mt-4 bg-orange-600 rounded-2xl p-5 shadow-lg shadow-orange-600/50 flex-col gap-3">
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

        <View className="px-5 pt-6 pb-3">
          <Text className="text-lg font-bold text-gray-900">
            Daftar Modul Pajak
          </Text>
        </View>

        {/* Module Cards */}
        <View className="px-5 gap-3">
          {TAX_MODULES.map((module) => (
            <TouchableOpacity
              key={module.id}
              className={`bg-white rounded-2xl p-4 flex-row items-center gap-3 shadow-sm border border-gray-100 ${module.locked ? "opacity-60 bg-gray-50" : ""}`}
              activeOpacity={module.locked ? 1 : 0.75}
              onPress={() => handleModulePress(module)}
            >
              {/* Card Left */}
              <View className="w-12 h-12 rounded-xl bg-orange-50 justify-center items-center">
                <Text className="text-2xl">{module.icon || "🏛️"}</Text>
              </View>

              {/* Card Content */}
              <View className="flex-1 gap-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    {module.chapter}
                  </Text>
                  {module.tag && (
                    <View
                      className="px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: module.tagColor || "#FFEDD5" }}
                    >
                      <Text
                        className="text-[10px] font-bold"
                        style={{ color: module.tagTextColor || "#C2410C" }}
                      >
                        {module.tag}
                      </Text>
                    </View>
                  )}
                </View>
                <Text
                  className="text-base font-bold text-gray-900"
                  numberOfLines={1}
                >
                  {module.title}
                </Text>
                <Text
                  className="text-xs text-gray-500 leading-tight"
                  numberOfLines={2}
                >
                  {module.description}
                </Text>

                {/* Progress Bar */}
                {!module.locked && (
                  <View className="flex-row items-center gap-2 mt-1">
                    <View className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <View
                        className="h-1 bg-orange-600 rounded-full"
                        style={{ width: `${module.progress || 0}%` }}
                      />
                    </View>
                    <Text className="text-xs font-semibold text-gray-400">
                      {module.progress || 0}%
                    </Text>
                  </View>
                )}
              </View>

              {/* Locked Icon */}
              {module.locked && (
                <View className="p-1">
                  <Ionicons name="lock-closed" size={18} color="#D1D5DB" />
                </View>
              )}

              {/* Arrow */}
              {!module.locked && (
                <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
