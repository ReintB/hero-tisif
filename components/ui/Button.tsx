import { ReactNode } from "react";
import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
    View
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  children?: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  textClassName?: string;
}

export function Button({
  title,
  children,
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
  className = "",
  textClassName = "",
  disabled,
  ...props
}: ButtonProps) {
  // Base classes
  const baseButtonClasses = "rounded-xl flex-row items-center justify-center";

  // Variant classes
  const variantClasses = {
    primary: "bg-blue-600 shadow-sm shadow-blue-600/30",
    secondary: "bg-slate-100",
    outline: "bg-transparent border-[1.5px] border-blue-600",
    ghost: "bg-transparent",
    danger: "bg-red-500",
  };

  // Size classes
  const sizeClasses = {
    sm: "py-2 px-3",
    md: "py-3.5 px-4",
    lg: "py-4 px-6",
  };

  // Text variant classes
  const textVariantClasses = {
    primary: "text-white",
    secondary: "text-slate-800",
    outline: "text-blue-600",
    ghost: "text-blue-600",
    danger: "text-white",
  };

  // Text size classes
  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const isDisabled = disabled || loading;

  const getContainerClasses = () => {
    return `${baseButtonClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${isDisabled ? "opacity-60" : ""} ${className}`;
  };

  const getTextClasses = () => {
    return `font-bold ${textVariantClasses[variant]} ${textSizeClasses[size]} ${textClassName}`;
  };

  return (
    <TouchableOpacity
      className={getContainerClasses()}
      disabled={isDisabled}
      activeOpacity={0.85}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "outline" || variant === "ghost" ? "#2563EB" : "white"
          }
        />
      ) : (
        <>
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          {title ? <Text className={getTextClasses()}>{title}</Text> : children}
          {rightIcon && <View className="ml-2">{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
}
