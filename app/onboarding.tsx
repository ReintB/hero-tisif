import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    title: "HERO",
    subtitle: "Higher, Education, Resilience, Ownership",
    description:
      "Platform belajar akuntansi & perpajakan terlengkap untuk UMKM Indonesia.",
    color: "bg-blue-50",
    accentText: "text-blue-700",
    accentBorder: "border-blue-700",
    accentBg: "bg-blue-700",
    image: require("../assets/images/welcome.jpeg"),
  },
  {
    id: "2",
    title: "Belajar Mudah",
    subtitle: "Modul Interaktif & Simulasi Kasus",
    description:
      "Pelajari akuntansi dan perpajakan langkah demi langkah dengan konten yang menarik dan mudah dipahami.",
    color: "bg-green-50",
    accentText: "text-green-700",
    accentBorder: "border-green-700",
    accentBg: "bg-green-700",
    image: require("../assets/images/ilustrasiBelajar.jpeg"),
  },
  {
    id: "3",
    title: "Kelola Bisnis",
    subtitle: "Tools Keuangan untuk UMKM",
    description:
      "Hitung HPP, buat laporan keuangan, dan kelola bisnis Anda dengan lebih efisien dan akurat.",
    color: "bg-orange-50",
    accentText: "text-orange-700",
    accentBorder: "border-orange-700",
    accentBg: "bg-orange-700",
    image: require("../assets/images/kelolaBisnis.jpeg"),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    },
  );

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.push("/auth/login");
    }
  };

  const handleSkip = () => {
    router.push("/auth/login");
  };

  const currentSlide = SLIDES[currentIndex];

  const renderItem = ({ item }: { item: (typeof SLIDES)[0] }) => (
    <View style={{ width }} className="flex-1 items-center">
      {/* Mascot Placeholder / Image */}
      <View className="w-full h-[360px] pt-4">
        {item.image ? (
          <Image
            source={item.image}
            style={{ width: "100%", height: "100%" }}
            resizeMode="contain"
          />
        ) : (
          <View className="flex-1 justify-center items-center gap-2">
            <Ionicons name="image-outline" size={64} color="#9CA3AF" />
            <Text
              className={`text-[13px] font-medium tracking-wide ${item.accentText}`}
            >
              Ilustrasi Maskot
            </Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="flex-1 px-8 pt-8 items-center">
        <Text className="text-[32px] font-extrabold text-gray-900 text-center tracking-tight mb-2">
          {item.title}
        </Text>
        <Text
          className={`text-sm font-semibold text-center mb-4 tracking-wide ${item.accentText}`}
        >
          {item.subtitle}
        </Text>
        <Text className="text-[15px] text-gray-500 text-center leading-6">
          {item.description}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Skip Button */}
      <View className="flex-row justify-end px-6 py-3">
        <TouchableOpacity onPress={handleSkip} className="py-1.5 px-3">
          <Text className="text-[15px] text-gray-400 font-medium">Lewati</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        scrollEnabled
      />

      {/* Bottom Controls */}
      <View className="px-6 pb-8 gap-4">
        {/* Dot Indicators */}
        <View className="flex-row justify-center items-center gap-2">
          {SLIDES.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentIndex
                  ? `w-6 ${currentSlide.accentBg}`
                  : "w-2 bg-gray-200"
              }`}
            />
          ))}
        </View>

        {/* Next / Get Started Button */}
        <TouchableOpacity
          className={`py-4 rounded-full items-center shadow-sm shadow-blue-700/30 ${currentSlide.accentBg}`}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text className="text-white text-base font-bold tracking-wide">
            {currentIndex === SLIDES.length - 1
              ? "Mulai Sekarang 🚀"
              : "Selanjutnya"}
          </Text>
        </TouchableOpacity>

        {/* Guest Mode */}
        {currentIndex === SLIDES.length - 1 && (
          <TouchableOpacity
            className="items-center py-2"
            onPress={() => router.push("/(tabs)/edukasi")}
          >
            <Text className="text-sm text-gray-400 font-medium">
              Atau Mode Tamu
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
