/**
 * Design Tokens - Border Radius
 * Extraídos do Figma Design System Folha.DS
 */

export const borderRadiusTokens = {
  // Tokens extraídos do Figma Base Tokens
  border: {
    square: 0, // p-size/0 - Sem border radius
    "radius-4": 4, // p-size/4 - 4px
    "radius-8": 8, // p-size/8 - 8px
    "radius-12": 12, // p-size/12 - 12px
    "radius-16": 16, // p-size/16 - 16px
    circle: 10000, // 10000px - Circle/Full radius
  },

  // Tokens semânticos para facilitar o uso
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  full: 10000,

  // Aliases para compatibilidade
  square: 0,
  small: 4,
  medium: 8,
  large: 12,
  xlarge: 16,
  circle: 10000,
} as const;

export type BorderRadiusTokens = typeof borderRadiusTokens;
