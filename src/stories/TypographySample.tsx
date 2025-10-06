import React from "react";
import { typographyTokens } from "../tokens/typography";

export interface TypographySampleProps {
  /** Text content */
  text?: string;
  /** Font size key */
  size?: keyof typeof typographyTokens.fontSize;
  /** Font weight key */
  weight?: keyof typeof typographyTokens.fontWeight;
}

/**
 * Componente para demonstrar os tokens de typography
 */
export const TypographySample: React.FC<TypographySampleProps> = ({
  size = "base",
  weight = "normal",
  text = "The quick brown fox jumps over the lazy dog",
}) => {
  const getSizeClass = (size: keyof typeof typographyTokens.fontSize) => {
    return `text-${size}`;
  };

  const getWeightClass = (weight: keyof typeof typographyTokens.fontWeight) => {
    return `font-${weight}`;
  };

  return (
    <div className="font-DEFAULT">
      <p
        className={`${getSizeClass(size)} ${getWeightClass(
          weight
        )} m-0 leading-relaxed`}
      >
        {text}
      </p>
      <div className="text-xs text-text-muted mt-1 font-system">
        Font: Graphik {weight} ({typographyTokens.fontWeight[weight]}) • Size:{" "}
        {size} ({typographyTokens.fontSize[size]})
      </div>
    </div>
  );
};
