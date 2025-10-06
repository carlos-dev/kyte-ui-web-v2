import React from "react";
import { spacingTokens } from "../tokens/spacing";

export interface SpacingDemoProps {
  /** Spacing value */
  spacing?:
    | keyof typeof spacingTokens.spacing
    | keyof typeof spacingTokens.semantic;
  /** Show visual spacing demonstration */
  showVisual?: boolean;
}

/**
 * Componente para demonstrar tokens de spacing
 */
export const SpacingDemo: React.FC<SpacingDemoProps> = ({
  spacing = 4,
  showVisual = true,
}) => {
  const getSpacingValue = (
    key:
      | keyof typeof spacingTokens.spacing
      | keyof typeof spacingTokens.semantic
  ) => {
    if (key in spacingTokens.spacing) {
      return spacingTokens.spacing[key as keyof typeof spacingTokens.spacing];
    }
    return spacingTokens.semantic[key as keyof typeof spacingTokens.semantic];
  };

  const spacingValue = getSpacingValue(spacing);

  return (
    <div className="flex flex-col gap-2">
      {showVisual && (
        <div className="flex items-center gap-4">
          <div
            className="bg-blue-gray-100 border-2 border-dashed border-blue-gray-300 rounded-sm"
            style={{ padding: spacingValue }}
          >
            <div className="bg-primary-medium text-white text-3xs font-medium flex items-center justify-center min-h-8 px-2 rounded-xs">
              Content
            </div>
          </div>
          <div className="text-3xs font-mono text-text-secondary">
            Padding: {spacingValue} ({spacing})
          </div>
        </div>
      )}
    </div>
  );
};
