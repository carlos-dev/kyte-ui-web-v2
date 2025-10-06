import React from "react";
import { typographyTokens } from "../tokens/typography";

interface ResponsiveTypographyDemoProps {
  /** Texto a ser exibido */
  text?: string;
  /** Mostrar informações dos breakpoints */
  showBreakpoints?: boolean;
}

/**
 * Demonstra a tipografia responsiva baseada nos tokens do Figma
 */
export const ResponsiveTypographyDemo: React.FC<
  ResponsiveTypographyDemoProps
> = ({ text = "Tipografia Responsiva", showBreakpoints = true }) => {
  const fontSizes = Object.keys(typographyTokens.fontSize) as Array<
    keyof typeof typographyTokens.fontSize
  >;

  return (
    <div className="font-default p-5">
      <h1 className="text-4xl font-bold mb-6 text-primary">
        Typography Scale Responsiva
      </h1>

      {showBreakpoints && (
        <div className="mb-8 p-4 bg-card border border-card-border rounded-lg">
          <h3 className="text-lg font-semibold mb-3">
            Breakpoints Responsivos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <div>
              📱 <strong>XS:</strong> 360px+ (mobile)
            </div>
            <div>
              📱 <strong>SM:</strong> 768px+ (tablet)
            </div>
            <div>
              💻 <strong>MD:</strong> 1024px+ (desktop)
            </div>
            <div>
              🖥️ <strong>LG:</strong> 1500px+ (large desktop)
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-5">
        {fontSizes.map((size) => (
          <div
            key={size}
            className="flex items-baseline gap-5 p-3 border border-border rounded"
          >
            <div className="min-w-20 text-xs font-medium text-secondary text-right">
              {size}
            </div>

            <div className="flex-1">
              <div
                className="font-normal text-primary mb-1"
                style={{ fontSize: `var(--font-size-${size})` }}
              >
                {text} ({size})
              </div>

              <div className="text-2xs text-muted font-mono">
                Base: {typographyTokens.fontSize[size]}
                {/* Informação sobre responsividade */}
                {size in typographyTokens.fontSizeResponsive && (
                  <>
                    {" "}
                    → LG:{" "}
                    {
                      typographyTokens.fontSizeResponsive[
                        size as keyof typeof typographyTokens.fontSizeResponsive
                      ].lg
                    }
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demonstração visual de responsividade */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Teste de Responsividade</h2>
        <p className="text-sm text-secondary mb-5">
          Redimensione a janela do navegador para ver os tamanhos mudarem
          automaticamente em telas grandes (1500px+).
        </p>

        <div className="p-6 bg-gradient-to-br from-primary-ultralight to-primary-light rounded-xl text-center">
          <h1 className="text-6xl font-bold mb-2 text-primary">
            Título Responsivo
          </h1>
          <p className="text-lg text-secondary">
            Este texto adapta-se automaticamente ao tamanho da tela
          </p>
        </div>
      </div>
    </div>
  );
};
