/**
 * Design Tokens - Spacing
 * Baseado em escala consistente para o design system
 */

export const spacingTokens = {
  // Spacing scale baseada em múltiplos de 4px (padrão comum)
  spacing: {
    0: "0px",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    7: "28px",
    8: "32px",
    9: "36px",
    10: "40px",
    12: "48px",
    16: "64px",
    20: "80px",
    24: "96px",
    32: "128px",
    40: "160px",
    48: "192px",
    56: "224px",
    64: "256px",
  },

  // Semantic spacing
  semantic: {
    xs: "4px", // Extra small
    sm: "8px", // Small
    md: "16px", // Medium
    lg: "24px", // Large
    xl: "32px", // Extra large
    "2xl": "48px", // 2X large
    "3xl": "64px", // 3X large
  },
} as const;

export type SpacingTokens = typeof spacingTokens;
