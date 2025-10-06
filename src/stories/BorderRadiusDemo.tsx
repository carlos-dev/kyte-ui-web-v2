import React from "react";
import { borderRadiusTokens } from "../tokens/borderRadius";

interface BorderRadiusDemoProps {
  /** Tamanho do elemento demo */
  size?: "sm" | "md" | "lg";
  /** Mostrar apenas tokens do Figma */
  figmaOnly?: boolean;
}

/**
 * Demonstra os tokens de border-radius extraídos do Figma Base Tokens
 */
export const BorderRadiusDemo: React.FC<BorderRadiusDemoProps> = ({
  size = "md",
  figmaOnly = false,
}) => {
  const sizeMap = {
    sm: "w-16 h-16", // 64px
    md: "w-20 h-20", // 80px
    lg: "w-24 h-24", // 96px
  };

  const elementClasses = sizeMap[size];

  // Tokens do Figma Base Tokens
  const figmaTokens = Object.entries(borderRadiusTokens.border);

  // Tokens semânticos
  const semanticTokens = [
    ["none", borderRadiusTokens.none],
    ["xs", borderRadiusTokens.xs],
    ["sm", borderRadiusTokens.sm],
    ["md", borderRadiusTokens.md],
    ["lg", borderRadiusTokens.lg],
    ["full", borderRadiusTokens.full],
  ];

  const tokensToShow = figmaOnly
    ? figmaTokens
    : [...figmaTokens, ...semanticTokens];

  return (
    <div className="flex flex-col gap-6">
      {figmaOnly && (
        <h3 className="text-xl font-semibold text-primary">
          Border Radius - Figma Base Tokens
        </h3>
      )}

      <div
        className="grid grid-cols-auto-fit gap-5 max-w-4xl"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
      >
        {tokensToShow.map(([key, value]) => (
          <div key={key} className="flex flex-col items-center gap-3">
            {/* Elemento visual */}
            <div
              className={`${elementClasses} bg-gradient-to-br from-green-400 to-green-600 border-2 border-gray-300 flex items-center justify-center text-white text-xs font-medium shadow-md`}
              style={{ borderRadius: `${value}px` }}
            >
              {value === 10000 ? "∞" : `${value}px`}
            </div>

            {/* Label */}
            <div className="text-center text-xs text-secondary">
              <div className="font-medium">{key}</div>
              <div className="text-2xs font-mono text-muted">
                {value === 10000 ? "circle" : `${value}px`}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Exemplo de uso */}
      <div className="mt-5 p-4 bg-card border border-card-border rounded-md">
        <h4 className="text-base font-medium mb-2 text-primary">Uso em CSS</h4>
        <code className="text-xs font-mono bg-blue-gray-100 px-1 py-0.5 rounded text-blue-gray-800">
          border-radius: var(--border-radius-{figmaOnly ? "12" : "md"});
        </code>
      </div>
    </div>
  );
};
