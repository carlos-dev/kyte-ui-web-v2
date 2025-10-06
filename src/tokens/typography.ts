/**
 * Design Tokens - Typography
 * Extraídos do Figma Design System via MCP com breakpoints responsivos
 */

export const typographyTokens = {
  // Font Family
  fontFamily: {
    default: "Graphik", // font-family default extraído do Figma
    system:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    mono: 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace',
  },

  // Font Sizes responsivos baseados na tabela do Figma
  fontSize: {
    // Tamanhos base (mobile/xs)
    "4xs": "8.1px", // font-size/4xs
    "3xs": "9.9px", // font-size/3xs
    "4xl": "25.2px", // font-size/4xl
    "5xl": "28.8px", // font-size/5xl
    "6xl": "32.4px", // font-size/6xl
    "7xl": "43.2px", // font-size/7xl
    "2xs": "10.8px", // font-size/2xs
    xs: "11.7px", // font-size/xs
    sm: "12.6px", // font-size/sm
    base: "14.4px", // font-size/base
    lg: "16.2px", // font-size/lg
    xl: "18px", // font-size/xl
    "2xl": "19.8px", // font-size/2xl
    "3xl": "21.6px", // font-size/3xl
  },

  // Font Sizes responsivos por breakpoint
  fontSizeResponsive: {
    "4xs": {
      xs: "8.1px",
      sm: "8.1px",
      md: "8.1px",
      lg: "9.9px",
    },
    "3xs": {
      xs: "9.9px",
      sm: "9.9px",
      md: "9.9px",
      lg: "12.1px",
    },
    "4xl": {
      xs: "25.2px",
      sm: "25.2px",
      md: "25.2px",
      lg: "30.8px",
    },
    "5xl": {
      xs: "28.8px",
      sm: "28.8px",
      md: "28.8px",
      lg: "35.2px",
    },
    "6xl": {
      xs: "32.4px",
      sm: "32.4px",
      md: "32.4px",
      lg: "39.6px",
    },
    "7xl": {
      xs: "43.2px",
      sm: "43.2px",
      md: "43.2px",
      lg: "52.8px",
    },
    "2xs": {
      xs: "10.8px",
      sm: "10.8px",
      md: "10.8px",
      lg: "13.2px",
    },
    xs: {
      xs: "11.7px",
      sm: "11.7px",
      md: "11.7px",
      lg: "14.3px",
    },
    sm: {
      xs: "12.6px",
      sm: "12.6px",
      md: "12.6px",
      lg: "15.4px",
    },
    base: {
      xs: "14.4px",
      sm: "14.4px",
      md: "14.4px",
      lg: "17.6px",
    },
    lg: {
      xs: "16.2px",
      sm: "16.2px",
      md: "16.2px",
      lg: "19.8px",
    },
    xl: {
      xs: "18px",
      sm: "18px",
      md: "18px",
      lg: "22px",
    },
    "2xl": {
      xs: "19.8px",
      sm: "19.8px",
      md: "19.8px",
      lg: "24.2px",
    },
    "3xl": {
      xs: "21.6px",
      sm: "21.6px",
      md: "21.6px",
      lg: "26.4px",
    },
  },

  // Breakpoints baseados na tabela viewport
  breakpoints: {
    xs: "360px", // min-width xs
    sm: "768px", // min-width sm
    md: "1024px", // min-width md
    lg: "1500px", // min-width lg
  },

  // Font Weights
  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },

  // Line Heights (calculados baseados nos tamanhos)
  lineHeight: {
    tight: "1.2",
    normal: "1.5",
    relaxed: "1.75",
  },
} as const;

export type TypographyTokens = typeof typographyTokens;
