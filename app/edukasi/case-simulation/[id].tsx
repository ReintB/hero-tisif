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
import { CASE_SIMULATIONS } from "../../../constants/caseSimulation";

export default function CaseSimulationDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const caseId = parseInt(params.id as string, 10);
  const currentCase = CASE_SIMULATIONS.find((c) => c.id === caseId);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Animation for feedback modal
  const fadeAnim = useRef(new Animated.Value(0)).current;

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

  if (!currentCase) {
    return (
      <SafeAreaView
        className="flex-1 bg-slate-50 justify-center items-center p-6"
        edges={["top", "bottom"]}
      >
        <Text className="text-slate-600 font-medium text-center mb-6">
          Kasus tidak ditemukan.
        </Text>
        <Button
          title="Kembali"
          onPress={() => router.back()}
          className="bg-green-600 px-8"
        />
      </SafeAreaView>
    );
  }

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
  };

  const handleReset = () => {
    setSelectedOption(null);
    setIsAnswered(false);
  };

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
          <Text className="text-xs text-green-600 font-bold">
            CASE SIMULATION
          </Text>
          <Text className="text-slate-500 font-medium text-sm">
            Case {currentCase.id}
          </Text>
        </View>
        <View className="w-10 h-10" />
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          <Card className="mb-8">
            <Text className="text-xl font-bold text-slate-800 leading-snug">
              {currentCase.title}
            </Text>
            <View className="mt-4 border-t border-slate-100 pt-4">
              <Text className="text-sm text-slate-700 leading-relaxed">
                {currentCase.question}
              </Text>
            </View>
          </Card>

          <View className="gap-y-4">
            {currentCase.options.map((opsi: string, index: number) => {
              const isSelected = selectedOption === index;
              const isCorrect =
                isAnswered && index === currentCase.correctAnswerIndex;
              const isWrong =
                isAnswered &&
                isSelected &&
                index !== currentCase.correctAnswerIndex;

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
                  optionStyle = "bg-slate-50 border-slate-200 opacity-50";
                  textStyle = "text-slate-400";
                }
              } else if (isSelected) {
                optionStyle = "bg-green-50 border-green-400";
                textStyle = "text-green-800 font-bold";
              }

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelectOption(index)}
                  disabled={isAnswered}
                  className={`p-4 rounded-xl border-2 flex-row items-center justify-between ${optionStyle}`}
                >
                  <View className="flex-1 mr-4">
                    <Text className={`text-base ${textStyle}`}>{opsi}</Text>
                  </View>
                  {isAnswered && (isCorrect || isWrong) && (
                    <Ionicons
                      name={isCorrect ? "checkmark-circle" : "close-circle"}
                      size={24}
                      color={isCorrect ? "#10b981" : "#f43f5e"}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {isAnswered && (
            <Animated.View
              style={{ opacity: fadeAnim }}
              className="mt-8 gap-y-4"
            >
              <Card className="bg-blue-50 border-blue-200">
                <Text className="font-bold text-blue-900 mb-2">
                  Pembahasan:
                </Text>
                <Text className="text-blue-800 leading-relaxed">
                  {currentCase.explanation}
                </Text>
              </Card>

              <View className="flex-row gap-x-3 mt-4">
                <Button
                  title="Ulangi Kasus Ini"
                  onPress={handleReset}
                  variant="secondary"
                  className="flex-1"
                />
                <Button
                  title="Kembali ke Daftar"
                  onPress={() => router.back()}
                  className="flex-1 bg-green-600"
                />
              </View>
            </Animated.View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
