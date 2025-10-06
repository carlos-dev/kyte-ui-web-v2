import React from "react";
import { typographyTokens } from "../tokens/typography";

/**
 * Demonstração completa da fonte Graphik
 */
export const GraphikDemo: React.FC = () => {
  const weights = Object.keys(typographyTokens.fontWeight) as Array<
    keyof typeof typographyTokens.fontWeight
  >;

  return (
    <div className="font-default p-5">
      <h1 className="text-5xl font-bold mb-6 text-primary">
        Graphik Font Family
      </h1>

      <p className="text-lg font-normal mb-8 text-secondary max-w-2xl">
        Uma fonte moderna e versátil, com 9 pesos diferentes e suporte completo
        a itálico. Perfeita para interfaces digitais e sistemas de design.
      </p>

      <div className="grid gap-4">
        {weights.map((weight) => (
          <div
            key={weight}
            className="flex items-center gap-5 py-3 border-b border-border"
          >
            <div className="min-w-30 text-xs font-medium text-secondary capitalize">
              {weight} ({typographyTokens.fontWeight[weight]})
            </div>

            <div className="flex-1">
              <div
                className="text-xl mb-1 text-primary"
                style={{ fontWeight: typographyTokens.fontWeight[weight] }}
              >
                The quick brown fox jumps over the lazy dog
              </div>
              <div
                className="text-xl text-secondary italic"
                style={{ fontWeight: typographyTokens.fontWeight[weight] }}
              >
                The quick brown fox jumps over the lazy dog (italic)
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-3xl font-semibold mb-4 text-primary">
          Typography Scale
        </h2>

        <div className="grid gap-3">
          {Object.entries(typographyTokens.fontSize).map(([key, value]) => (
            <div key={key} className="flex items-baseline gap-4">
              <span className="min-w-15 text-xs font-medium text-secondary font-mono">
                {key}: {value}
              </span>
              <span
                className="font-normal text-primary"
                style={{ fontSize: value }}
              >
                Graphik Font Scale
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
