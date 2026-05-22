import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CASE_SIMULATIONS } from "../../../constants/caseSimulation";

export default function CaseSimulationScreen() {
  const router = useRouter();

  const handleCasePress = (caseId: number) => {
    router.push(`/edukasi/case-simulation/${caseId}` as any);
  };

  const totalCases = CASE_SIMULATIONS.length;

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top", "bottom"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3.5 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-1 mr-2">
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <View className="flex-1 flex-row items-center">
          <Text className="text-lg font-bold text-gray-900 ml-1">
            Case Simulation
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        {/* Progress Overview Card */}
        <View className="mx-5 mt-4 bg-green-600 rounded-2xl p-5 shadow-lg shadow-green-600/50 flex-col gap-3">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-sm font-bold text-white">
                Simulasi Tersedia
              </Text>
              <Text className="text-xs text-white/70 mt-1">
                Tantang kemampuan Anda dalam studi kasus nyata.
              </Text>
            </View>
            <View className="w-12 h-12 bg-white/20 rounded-xl justify-center items-center">
              <Text className="text-2xl">🎮</Text>
            </View>
          </View>
        </View>

        <View className="px-5 pt-6 pb-3">
          <Text className="text-lg font-bold text-gray-900">Daftar Kasus</Text>
        </View>

        {/* Case Cards */}
        <View className="px-5 gap-3">
          {CASE_SIMULATIONS.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white rounded-2xl p-4 flex-row items-center gap-3 shadow-sm border border-gray-100"
              activeOpacity={0.75}
              onPress={() => handleCasePress(item.id)}
            >
              {/* Card Left */}
              <View className="w-12 h-12 rounded-xl bg-green-50 justify-center items-center">
                <Text className="text-xl font-bold text-green-700">
                  {item.id}
                </Text>
              </View>

              {/* Card Content */}
              <View className="flex-1 gap-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Case {item.id}
                  </Text>
                </View>
                <Text
                  className="text-base font-bold text-gray-900"
                  numberOfLines={2}
                >
                  {item.title}
                </Text>
              </View>

              {/* Arrow */}
              <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
