import { useIoniconsLoaded } from "@/features/todo/hooks/useIoniconsLoaded";
import { COLORS } from "@/shared/constants/ui";
import { Ionicons } from '@expo/vector-icons';
import React from "react";
import { ActivityIndicator, StyleSheet, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { TextWrapper } from "./TextWrapper";

// TouchableOpacity - old
// Pressable - new

type ButtonProps = TouchableOpacityProps & {
  label?: string,
  icon?: React.ComponentProps<typeof Ionicons>['name'],
  size?: "sm" | "md" | "lg",
  variant?: "secondary" | "delete",
  disabled?: boolean
}
export const Button: React.FC<ButtonProps> = ({
  label, 
  icon, 
  size = "md", 
  variant,
  disabled,
  ...props
}) => {
  const iconReady = useIoniconsLoaded();
  const getTextVariant = () => {
    if (size === "lg") {
      return "heading";
    }
    return "small";
  }

  // Pressable is new alternative. Implement with callback in styles + add opacity: 0.6
  return <TouchableOpacity 
    style={[styles.base, 
      size && styles[size],
      variant && styles[variant],
      disabled && styles.disabled
    ]} 
    disabled={disabled}
    {...props}
  >
    {label && <TextWrapper variant={getTextVariant()}>{label}</TextWrapper>}
    {icon && (
      iconReady ?
        <Ionicons style={{color: COLORS.PRIMARY_TEXT}} name={icon} size={20} />
        : <ActivityIndicator size="small" color={COLORS.PRIMARY_TEXT} />
      )
    }
  </TouchableOpacity>
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.PRIMARY_TEXT
  },
  disabled: {
    opacity: 0.6
  },
  // sizes
  sm: {
    paddingHorizontal: 12,
  },
  md: {
    paddingHorizontal: 20,
  },
  lg: {
    paddingHorizontal: 30,
  },
  // variants
  delete: {
    backgroundColor: COLORS.PRIMARY_DELETE_BUTTON
  },
  secondary: {
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
    borderColor: COLORS.PRIMARY_ACTIVE_BUTTON
  }
});
