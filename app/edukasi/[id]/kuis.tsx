import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card } from "../../../components/ui";
import { materiMap } from "../../../constants/materi";

export default function KuisScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const materiId = (params.id as string) || "1";
  const materi = materiMap[materiId as keyof typeof materiMap];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Animation for feedback modal
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = materi.kuis[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === materi.kuis.length - 1;

  // Fade in animation for answer feedback
  useEffect(() => {
    if (isAnswered) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [isAnswered, fadeAnim]);

  if (!materi || !materi.kuis || materi.kuis.length === 0) {
    return (
      <SafeAreaView
        className="flex-1 bg-slate-50 justify-center items-center p-6"
        edges={["top", "bottom"]}
      >
        <Text className="text-slate-600 font-medium text-center mb-6">
          Belum ada kuis untuk materi ini.
        </Text>
        <Button
          title="Kembali"
          onPress={() => router.back()}
          className="bg-sky-600 px-8"
        />
      </SafeAreaView>
    );
  }

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuestion.jawabanBenar) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowResult(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    const percentage = Math.round((score / materi.kuis.length) * 100);
    let message = "";
    if (percentage >= 80) message = "Luar Biasa!";
    else if (percentage >= 60) message = "Kerja Bagus!";
    else message = "Ayo Belajar Lagi!";

    return (
      <SafeAreaView className="flex-1 bg-slate-50" edges={["top", "bottom"]}>
        <View className="flex-1 items-center justify-center p-8">
          <Card className="w-full items-center py-10">
            <View className="w-24 h-24 rounded-full bg-sky-100 items-center justify-center mb-6">
              <Text className="text-3xl">🎯</Text>
            </View>

            <Text className="text-2xl font-black text-slate-800 mb-2">
              {message}
            </Text>
            <Text className="text-slate-500 mb-8 text-center bg-slate-50 py-2 px-4 rounded-xl">
              Skor Kamu:{" "}
              <Text className="font-bold text-sky-600">{score.toString()}</Text>{" "}
              dari{" "}
              <Text className="font-bold">{materi.kuis.length.toString()}</Text>
            </Text>

            <View className="w-full gap-y-3">
              <Button
                title="Ulangi Kuis"
                onPress={handleReset}
                variant="primary"
                className="bg-sky-600 rounded-2xl py-4"
                leftIcon={<Ionicons name="refresh" size={20} color="white" />}
              />

              <Button
                title="Kembali ke Menu"
                onPress={() => router.push("/(tabs)/edukasi")}
                variant="secondary"
                className="rounded-2xl py-4"
                leftIcon={<Ionicons name="home" size={20} color="#0f172a" />}
              />
            </View>
          </Card>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top", "bottom"]}>
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-200 bg-white">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 bg-slate-100 rounded-full items-center justify-center"
        >
          <Ionicons name="close" size={20} color="#64748b" />
        </TouchableOpacity>
        <View className="items-center">
          <Text className="text-xs text-sky-600 font-bold">
            KUIS • {materi.bab}
          </Text>
          <Text className="text-slate-500 font-medium text-sm">
            Soal {currentQuestionIndex + 1}/{materi.kuis.length}
          </Text>
        </View>
        <View className="w-10 h-10" />
      </View>

      <View className="h-1.5 w-full bg-slate-200">
        <View
          className="h-full bg-sky-500"
          style={{
            width: `${((currentQuestionIndex + 1) / materi.kuis.length) * 100}%`,
          }}
        />
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          <Card className="mb-8">
            <Text className="text-xl font-bold text-slate-800 leading-snug">
              {currentQuestion.pertanyaan}
            </Text>
          </Card>

          <View className="gap-y-4">
            {currentQuestion.opsi.map((opsi: string, index: number) => {
              const isSelected = selectedOption === index;
              const isCorrect =
                isAnswered && index === currentQuestion.jawabanBenar;
              const isWrong =
                isAnswered &&
                isSelected &&
                index !== currentQuestion.jawabanBenar;

              let optionStyle = "bg-white border-slate-200";
              let textStyle = "text-slate-700";

              if (isAnswered) {
                if (isCorrect) {
                  optionStyle = "bg-emerald-50 border-emerald-400";
                  textStyle = "text-emerald-800 font-bold";
                } else if (isWrong) {
                  optionStyle = "bg-rose-50 border-rose-400";
                  textStyle = "text-rose-800";
                } else {
                  optionStyle = "bg-slate-50 border-slate-200 opacity-60";
                  textStyle = "text-slate-400";
                }
              } else if (isSelected) {
                // Just in case (though it flips immediately to isAnswered=true)
                optionStyle = "bg-sky-50 border-sky-400";
                textStyle = "text-sky-800 font-bold";
              }

              return (
                <TouchableOpacity
                  key={index}
                  disabled={isAnswered}
                  onPress={() => handleSelectOption(index)}
                  className={`p-5 rounded-2xl border-2 shadow-sm ${optionStyle} flex-row items-center`}
                  activeOpacity={0.7}
                >
                  <View
                    className={`w-8 h-8 rounded-full border-2 items-center justify-center mr-4 
                    ${
                      isCorrect
                        ? "bg-emerald-500 border-emerald-500"
                        : isWrong
                          ? "bg-rose-500 border-rose-500"
                          : isSelected
                            ? "border-sky-500"
                            : "border-slate-300 bg-slate-50"
                    }`}
                  >
                    {isCorrect && (
                      <Ionicons name="checkmark" size={16} color="white" />
                    )}
                    {isWrong && (
                      <Ionicons name="close" size={16} color="white" />
                    )}
                    {!isCorrect && !isWrong && (
                      <Text className="font-bold text-slate-400 text-xs">
                        {String.fromCharCode(65 + index)}
                      </Text>
                    )}
                  </View>
                  <Text className={`flex-1 text-base ${textStyle}`}>
                    {opsi}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {isAnswered && (
        <Animated.View
          className="bg-white rounded-t-3xl shadow-up border-t border-slate-100 p-6 pt-5"
          style={{ opacity: fadeAnim }}
        >
          <View className="mb-4">
            <Text
              className={`font-black text-lg mb-2 ${
                selectedOption === currentQuestion.jawabanBenar
                  ? "text-emerald-600"
                  : "text-rose-600"
              }`}
            >
              {selectedOption === currentQuestion.jawabanBenar
                ? "🎉 Benar Sekali!"
                : "Satu Langkah Lagi!"}
            </Text>
            <Text className="text-slate-600 font-medium bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed text-[15px]">
              <Text className="font-bold text-slate-800">Pembahasan: </Text>
              {currentQuestion.pembahasan}
            </Text>
          </View>

          <Button
            title={
              isLastQuestion ? "Selesaikan Kuis" : "Lanjut ke Soal Berikutnya"
            }
            onPress={handleNext}
            className={`py-4 rounded-2xl ${
              selectedOption === currentQuestion.jawabanBenar
                ? "bg-emerald-500 shadow-emerald-500/30"
                : "bg-sky-600 shadow-sky-600/30"
            }`}
            rightIcon={
              !isLastQuestion ? (
                <Ionicons name="arrow-forward" size={20} color="white" />
              ) : undefined
            }
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
