import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    TextInput as RNTextInput,
    Text,
    TextInputProps,
    TouchableOpacity,
    View,
} from "react-native";

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
  containerClassName?: string;
  inputClassName?: string;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  isPassword,
  containerClassName = "",
  inputClassName = "",
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const getBorderColor = () => {
    if (error) return "border-red-500";
    if (isFocused) return "border-blue-600";
    return "border-gray-200";
  };

  return (
    <View className={`w-full ${containerClassName}`}>
      {label && (
        <Text className="text-gray-700 font-medium mb-1.5 ml-1">{label}</Text>
      )}

      <View
        className={`flex-row items-center border-[1.5px] rounded-xl bg-gray-50 overflow-hidden ${getBorderColor()}`}
      >
        {leftIcon && <View className="pl-4">{leftIcon}</View>}

        <RNTextInput
          className={`flex-1 px-4 py-3.5 text-[15px] text-gray-900 bg-transparent ${inputClassName}`}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={isPassword && !passwordVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {isPassword ? (
          <TouchableOpacity
            className="px-4 py-3.5"
            onPress={() => setPasswordVisible(!passwordVisible)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={passwordVisible ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        ) : (
          rightIcon && <View className="pr-4">{rightIcon}</View>
        )}
      </View>

      {error ? (
        <Text className="text-red-500 text-xs mt-1 ml-1">{error}</Text>
      ) : null}
    </View>
  );
}
