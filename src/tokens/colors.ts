/**
 * Design Tokens - Cores Primitives
 * Extraídos do Figma Design System via MCP
 */

export const colorTokens = {
  // Cores neutras
  neutral: {
    white: "#FFFFFF",
    black: "#101010",
  },

  // Cores primárias (blue)
  blue: {
    500: "#4286F4",
  },

  // Blue-gray palette
  blueGray: {
    50: "#F7F7F8",
    100: "#EFF1F3",
    200: "#E8E9EA",
    300: "#D9D0CE2",
    400: "#A9B1BE",
    500: "#808C9E",
    600: "#535D6E",
    700: "#444E5E",
    800: "#363F4D",
    900: "#2A323F",
  },

  // Cores semânticas - Primary (Teal baseado no Figma)
  primary: {
    ultralight: "#B3E5E1", // colors/teal/200 - baseado na visualização do Figma
    light: "#7DD3C7", // colors/teal/300 - baseado na visualização do Figma
    medium: "#4FB3A6", // colors/teal/400 - baseado na visualização do Figma
    dark: "#2A7A70", // colors/teal/700 - baseado na visualização do Figma
    ultradark: "#1A5A54", // colors/teal/800 - baseado na visualização do Figma
    // Cores exatas do Figma Button Primary
    default: "#2dd2ad", // primary - Figma Button Primary default
    hover: "#1f8f75", // on-primary-container - Figma Button Primary hover
    container: "#d5f6ee", // primary-container - Figma Button Primary ghost hover
  },

  // Cores do design system (layer)
  surface: {
    // do design system
    light: "rgba(21,24,30,0.04)", // background sutil
    hover: "rgba(21,24,30,0.08)", // background hover
    disabled: "rgba(21,24,30,0.04)", // background desabilitado
    // do palette
    white: "#FFFFFF", // colors/neutral/white
    base: "#F8FAFC", // colors/blue-gray/50 - baseado na visualização do Figma
  },
  text: {
    primary: "rgba(21,24,30,0.8)", // texto principal
    disabled: "rgba(21,24,30,0.24)", // texto desabilitado
  },
  border: {
    default: "rgba(21,24,30,0.8)", // border padrão
    disabled: "rgba(21,24,30,0.24)", // border desabilitado
  },

  // Cores secundárias (Blue-gray baseado no Figma)
  secondary: {
    ultralight: "#E2E8F0", // colors/blue-gray/300 - baseado na visualização do Figma
    light: "#CBD5E0", // colors/blue-gray/400 - baseado na visualização do Figma
    medium: "#A0AEC0", // colors/blue-gray/500 - baseado na visualização do Figma
    dark: "#4A5568", // colors/blue-gray/800 - baseado na visualização do Figma
    ultradark: "#2D3748", // colors/blue-gray/900 - baseado na visualização do Figma
  },

  // Cores de superfície

  // Cores semânticas extraídas do Figma
  semantic: {
    // Info (usando primary teal)
    info: {
      ultralight: "#B3E5E1",
      light: "#7DD3C7",
      medium: "#4FB3A6",
      dark: "#2A7A70",
      ultradark: "#1A5A54",
    },

    // Error (placeholder - não visível na layer atual)
    error: {
      light: "#FEB2B2",
      medium: "#F56565",
      dark: "#C53030",
    },

    // Alert/Warning (placeholder - não visível na layer atual)
    alert: {
      light: "#F6E05E",
      medium: "#D69E2E",
      dark: "#B7791F",
    },

    // Disabled state
    disabled: {
      background: "#E2E8F0",
      text: "#A0AEC0",
      border: "#CBD5E0",
    },
  },

  // Purple accent (extraído do Figma)
  purple: {
    500: "#8B5CF6", // colors/purple/500 - baseado na visualização do Figma
  },

  // Pink highlight (extraído do Figma)
  pink: {
    500: "#EC4899", // colors/pink/500 - baseado na visualização do Figma
  },

  // Cores semânticas - Accent (Yellow/Grano)
  accent: {
    medium: "#F6E05E", // yellow/500 - estimativa baseada na visualização
  },
} as const;

export type ColorTokens = typeof colorTokens;
