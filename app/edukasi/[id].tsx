import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { materiMap } from "../../constants/materi";
import { ContentBlock } from "../../types/edukasi";

export default function EdukasiDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const materiId = (params.id as string) || "1";
  const materi = materiMap[materiId as keyof typeof materiMap];

  if (!materi) {
    return (
      <SafeAreaView
        className="flex-1 bg-slate-50 justify-center items-center"
        edges={["top", "bottom"]}
      >
        <Text className="text-slate-600 font-medium">
          Materi tidak ditemukan.
        </Text>
        <TouchableOpacity
          className="mt-4 bg-sky-600 px-6 py-2 rounded-xl"
          onPress={() => router.back()}
        >
          <Text className="text-white font-medium">Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const renderContentBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case "h2":
        return (
          <Text
            key={String(index)}
            className="text-lg font-bold text-slate-800 mt-6 mb-2"
          >
            {block.text}
          </Text>
        );
      case "subtitle":
        return (
          <Text
            key={String(index)}
            className="text-base font-bold text-slate-800 mt-4 mb-2"
          >
            {block.text}
          </Text>
        );
      case "p":
        return (
          <Text
            key={String(index)}
            className="text-slate-600 leading-relaxed mb-4 text-[15px]"
          >
            {block.text}
          </Text>
        );
      case "highlight":
        return (
          <View
            key={String(index)}
            className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl my-4"
          >
            <Text className="text-amber-900 leading-relaxed text-[15px] italic">
              {block.text}
            </Text>
          </View>
        );
      case "formula":
        return (
          <View
            key={String(index)}
            className="bg-slate-100 p-5 rounded-xl my-4 items-center"
          >
            {block.text.split("\n").map((line, i) => (
              <Text
                key={String(i)}
                className={`text-slate-800 font-bold ${line === "ATAU" ? "text-sm my-2 text-slate-500" : "text-base"}`}
              >
                {line}
              </Text>
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top", "bottom"]}>
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-200 bg-white shadow-sm z-10">
        <View className="flex-row items-center flex-1">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center mr-4"
          >
            <Ionicons name="arrow-back" size={20} color="#0f172a" />
          </TouchableOpacity>
          <View className="flex-1 justify-center">
            <Text className="text-xs text-sky-600 font-extrabold uppercase tracking-widest mb-0.5">
              {materi.bab}
            </Text>
            <Text
              className="text-lg font-black text-slate-800"
              numberOfLines={1}
            >
              {materi.judul}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-6 pb-24">
        <View className="mb-6">
          <Text className="text-3xl font-extrabold text-slate-900 leading-tight">
            {materi.judul}
          </Text>
          <View className="h-1 w-16 bg-sky-500 rounded-full mt-4" />
        </View>

        <View className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8">
          {materi.konten.map((block: ContentBlock, index: number) =>
            renderContentBlock(block, index),
          )}
        </View>

        {materi.kuis && materi.kuis.length > 0 && (
          <TouchableOpacity
            className="bg-sky-600 py-4 rounded-2xl items-center shadow-sm shadow-sky-200"
            onPress={() => router.push(`/edukasi/${materiId}/kuis` as any)}
          >
            <Text className="text-white font-bold text-lg">
              Mulai Uji Pemahaman
            </Text>
          </TouchableOpacity>
        )}

        <View className="h-12" />
      </ScrollView>
    </SafeAreaView>
  );
}
