import { COLORS } from "@/shared/constants/ui";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity } from "react-native";

type CheckboxProps = {
  checked?: boolean;
  onCheck?: () => void;
}
export const Checkbox: React.FC<CheckboxProps> = ({checked, onCheck}) => (
  <TouchableOpacity onPress={onCheck}>
    <Ionicons name={checked ? "checkmark-circle" : "ellipse-outline"} size={24} color={checked ? COLORS.SUCCESS : COLORS.PRIMARY_BORDER} />
  </TouchableOpacity>
);
