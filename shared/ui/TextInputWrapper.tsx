import { COLORS } from "@/shared/constants/ui";
import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

type TextInputWrapperProps = TextInputProps & {
  isError?: boolean;
};
export const TextInputWrapper: React.FC<TextInputWrapperProps> = ({
  isError,
  ...props
}) => {
  return (
    <TextInput 
      style={[styles.base, isError && styles.error]} 
      placeholderTextColor={COLORS.PLACEHOLDER} 
      underlineColorAndroid="transparent"
      {...props} 
    />    
  );
};

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    color: COLORS.PRIMARY_TEXT,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_BORDER,
    flex: 1
  },
  error: {
    borderColor: COLORS.ERROR
  }
});