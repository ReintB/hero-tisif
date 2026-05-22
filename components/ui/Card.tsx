import { ReactNode } from "react";
import { TouchableOpacity, View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: ReactNode;
  className?: string;
  onPress?: () => void;
  activeOpacity?: number;
}

export function Card({
  children,
  className = "",
  onPress,
  activeOpacity = 0.85,
  ...props
}: CardProps) {
  const baseClasses =
    "bg-white p-6 rounded-3xl shadow-sm border border-slate-100";
  const mergedClasses = `${baseClasses} ${className}`;

  if (onPress) {
    return (
      <TouchableOpacity
        className={mergedClasses}
        onPress={onPress}
        activeOpacity={activeOpacity}
        {...(props as any)}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View className={mergedClasses} {...props}>
      {children}
    </View>
  );
}
