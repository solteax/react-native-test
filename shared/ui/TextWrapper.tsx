import { COLORS } from "@/shared/constants/ui";
import { StyleSheet, Text, TextProps } from "react-native";

type TextWrapperProps = TextProps & {
  variant?: "title" | "subtitle" | "heading" | "small"
}

export const TextWrapper:React.FC<TextWrapperProps> = ({style, variant, ...props}) => {
  return <Text style={[styles.base, variant && styles[variant], style]} {...props} />;
};

const styles = StyleSheet.create({
  base: {
    color: COLORS.PRIMARY_TEXT
  },
  title: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "300",
  },
  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
  },
  small: {
    fontSize: 14,
    lineHeight: 18,
  },
});