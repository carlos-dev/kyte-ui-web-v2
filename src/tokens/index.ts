import { colorTokens } from "./colors";
import { typographyTokens } from "./typography";
import { spacingTokens } from "./spacing";
import { borderRadiusTokens } from "./borderRadius";

// Export all tokens
export { colorTokens } from "./colors";
export { typographyTokens } from "./typography";
export { spacingTokens } from "./spacing";
export { borderRadiusTokens } from "./borderRadius";

// Export types
export type ColorTokens = typeof colorTokens;
export type TypographyTokens = typeof typographyTokens;
export type SpacingTokens = typeof spacingTokens;
export type BorderRadiusTokens = typeof borderRadiusTokens;

/**
 * All design tokens in one object
 */
export const designTokens = {
  colors: colorTokens,
  typography: typographyTokens,
  spacing: spacingTokens,
  borderRadius: borderRadiusTokens,
} as const;

/**
 * Utilitário para acessar cores de forma type-safe
 */
export function getColor(path: string): string {
  const keys = path.split(".");
  let current: any = colorTokens;

  for (const key of keys) {
    current = current?.[key];
  }

  return current || "#000000";
}

/**
 * CSS Custom Properties para tokens de cores
 */
export const cssVariables = {
  // Neutras
  "--color-neutral-white": colorTokens.neutral.white,
  "--color-neutral-black": colorTokens.neutral.black,

  // Blue
  "--color-blue-500": colorTokens.blue[500],

  // Blue-gray
  "--color-blue-gray-50": colorTokens.blueGray[50],
  "--color-blue-gray-100": colorTokens.blueGray[100],
  "--color-blue-gray-200": colorTokens.blueGray[200],
  "--color-blue-gray-300": colorTokens.blueGray[300],
  "--color-blue-gray-400": colorTokens.blueGray[400],
  "--color-blue-gray-500": colorTokens.blueGray[500],
  "--color-blue-gray-600": colorTokens.blueGray[600],
  "--color-blue-gray-700": colorTokens.blueGray[700],
  "--color-blue-gray-800": colorTokens.blueGray[800],
  "--color-blue-gray-900": colorTokens.blueGray[900],

  // Primary (Teal)
  "--color-primary-ultralight": colorTokens.primary.ultralight,
  "--color-primary-light": colorTokens.primary.light,
  "--color-primary-medium": colorTokens.primary.medium,
  "--color-primary-dark": colorTokens.primary.dark,
  "--color-primary-ultradark": colorTokens.primary.ultradark,
  "--color-primary-default": colorTokens.primary.default,
  "--color-primary-hover": colorTokens.primary.hover,
  "--color-primary-container": colorTokens.primary.container,

  // Design System Colors
  "--color-text-primary": colorTokens.text.primary,
  "--color-text-disabled": colorTokens.text.disabled,
  "--color-surface-light": colorTokens.surface.light,
  "--color-surface-hover": colorTokens.surface.hover,
  "--color-surface-disabled": colorTokens.surface.disabled,
  "--color-surface-white": colorTokens.surface.white,
  "--color-surface-base": colorTokens.surface.base,
  "--color-border-default": colorTokens.border.default,
  "--color-border-disabled": colorTokens.border.disabled,

  // Secondary
  "--color-secondary-ultralight": colorTokens.secondary.ultralight,
  "--color-secondary-light": colorTokens.secondary.light,
  "--color-secondary-medium": colorTokens.secondary.medium,
  "--color-secondary-dark": colorTokens.secondary.dark,
  "--color-secondary-ultradark": colorTokens.secondary.ultradark,

  // Surface
  // As propriedades já foram definidas acima, removendo duplicidade

  // Semantic
  "--color-semantic-info-ultralight": colorTokens.semantic.info.ultralight,
  "--color-semantic-info-light": colorTokens.semantic.info.light,
  "--color-semantic-info-medium": colorTokens.semantic.info.medium,
  "--color-semantic-info-dark": colorTokens.semantic.info.dark,
  "--color-semantic-info-ultradark": colorTokens.semantic.info.ultradark,

  "--color-semantic-error-light": colorTokens.semantic.error.light,
  "--color-semantic-error-medium": colorTokens.semantic.error.medium,
  "--color-semantic-error-dark": colorTokens.semantic.error.dark,

  "--color-semantic-alert-light": colorTokens.semantic.alert.light,
  "--color-semantic-alert-medium": colorTokens.semantic.alert.medium,
  "--color-semantic-alert-dark": colorTokens.semantic.alert.dark,

  "--color-semantic-disabled-background":
    colorTokens.semantic.disabled.background,
  "--color-semantic-disabled-text": colorTokens.semantic.disabled.text,
  "--color-semantic-disabled-border": colorTokens.semantic.disabled.border,

  // Purple
  "--color-purple-500": colorTokens.purple[500],

  // Pink
  "--color-pink-500": colorTokens.pink[500],

  // Accent
  "--color-accent-medium": colorTokens.accent.medium,

  // Typography
  "--font-family-default": typographyTokens.fontFamily.default,
  "--font-family-system": typographyTokens.fontFamily.system,
  "--font-family-mono": typographyTokens.fontFamily.mono,

  "--font-size-4xs": typographyTokens.fontSize["4xs"],
  "--font-size-3xs": typographyTokens.fontSize["3xs"],
  "--font-size-2xs": typographyTokens.fontSize["2xs"],
  "--font-size-xs": typographyTokens.fontSize.xs,
  "--font-size-sm": typographyTokens.fontSize.sm,
  "--font-size-base": typographyTokens.fontSize.base,
  "--font-size-lg": typographyTokens.fontSize.lg,
  "--font-size-xl": typographyTokens.fontSize.xl,
  "--font-size-2xl": typographyTokens.fontSize["2xl"],
  "--font-size-3xl": typographyTokens.fontSize["3xl"],
  "--font-size-4xl": typographyTokens.fontSize["4xl"],
  "--font-size-5xl": typographyTokens.fontSize["5xl"],
  "--font-size-6xl": typographyTokens.fontSize["6xl"],
  "--font-size-7xl": typographyTokens.fontSize["7xl"],

  "--font-weight-light": typographyTokens.fontWeight.light,
  "--font-weight-normal": typographyTokens.fontWeight.normal,
  "--font-weight-medium": typographyTokens.fontWeight.medium,
  "--font-weight-semibold": typographyTokens.fontWeight.semibold,
  "--font-weight-bold": typographyTokens.fontWeight.bold,

  // Spacing
  "--spacing-0": spacingTokens.spacing[0],
  "--spacing-1": spacingTokens.spacing[1],
  "--spacing-2": spacingTokens.spacing[2],
  "--spacing-3": spacingTokens.spacing[3],
  "--spacing-4": spacingTokens.spacing[4],
  "--spacing-5": spacingTokens.spacing[5],
  "--spacing-6": spacingTokens.spacing[6],
  "--spacing-8": spacingTokens.spacing[8],
  "--spacing-10": spacingTokens.spacing[10],
  "--spacing-12": spacingTokens.spacing[12],
  "--spacing-16": spacingTokens.spacing[16],
  "--spacing-20": spacingTokens.spacing[20],
  "--spacing-24": spacingTokens.spacing[24],

  "--spacing-xs": spacingTokens.semantic.xs,
  "--spacing-sm": spacingTokens.semantic.sm,
  "--spacing-md": spacingTokens.semantic.md,
  "--spacing-lg": spacingTokens.semantic.lg,
  "--spacing-xl": spacingTokens.semantic.xl,
  "--spacing-2xl": spacingTokens.semantic["2xl"],
  "--spacing-3xl": spacingTokens.semantic["3xl"],

  // Border Radius (do Figma Base Tokens)
  "--radius-none": `${borderRadiusTokens.none}px`,
  "--radius-xs": `${borderRadiusTokens.xs}px`,
  "--radius-sm": `${borderRadiusTokens.sm}px`,
  "--radius-md": `${borderRadiusTokens.md}px`,
  "--radius-lg": `${borderRadiusTokens.lg}px`,
  "--radius-full": `${borderRadiusTokens.full}px`,

  // Tokens específicos do Figma
  "--border-square": `${borderRadiusTokens.border.square}px`,
  "--border-radius-4": `${borderRadiusTokens.border["radius-4"]}px`,
  "--border-radius-8": `${borderRadiusTokens.border["radius-8"]}px`,
  "--border-radius-12": `${borderRadiusTokens.border["radius-12"]}px`,
  "--border-radius-16": `${borderRadiusTokens.border["radius-16"]}px`,
  "--border-circle": `${borderRadiusTokens.border.circle}px`,
} as const;
