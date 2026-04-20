import type React from "react";
import { Text as RNText, type TextProps, type TextStyle } from "react-native";
import { colors, typography } from "../../constants/theme";

interface CustomTextProps extends TextProps {
  variant?: "h1" | "h2" | "body" | "caption" | "button";
  color?: keyof typeof colors;
  align?: TextStyle["textAlign"];
}

export const Text: React.FC<CustomTextProps> = ({
  variant = "body",
  color = "text",
  align = "left",
  style,
  children,
  ...props
}) => {
  return (
    <RNText
      style={[typography[variant], { color: colors[color], textAlign: align }, style]}
      {...props}
    >
      {children}
    </RNText>
  );
};
