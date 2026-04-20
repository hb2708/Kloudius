const THEME_COLORS = {
  // Primary brand colors
  primary: "#4f46e5", // Indigo 600
  primaryDark: "#4338ca", // Indigo 700
  accent: "#10b981", // Emerald 500

  // Background colors
  background: "#f8fafc", // Slate 50
  surface: "#ffffff", // White
  surfaceLight: "#f1f5f9", // Slate 100

  // Text colors
  text: "#0f172a", // Slate 900
  textMuted: "#475569", // Slate 600
  textDim: "#94a3b8", // Slate 400
  textInverse: "#ffffff",

  // Functional colors
  error: "#ef4444", // Red 500
  success: "#22c55e", // Green 500
  border: "#e2e8f0", // Slate 200
  inputBg: "#ffffff", // White
  white: "#ffffff",
};

export const THEME = {
  colors: THEME_COLORS,

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },

  typography: {
    h1: {
      fontSize: 32,
      fontWeight: "700" as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: "600" as const,
      lineHeight: 32,
    },
    body: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: "400" as const,
      lineHeight: 20,
    },
    button: {
      fontSize: 16,
      fontWeight: "600" as const,
    },
  },
};

export const { colors, spacing, borderRadius, typography } = THEME;

export type ThemeColors = typeof THEME_COLORS;
