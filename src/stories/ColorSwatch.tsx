export interface ColorSwatchProps {
  /** Nome da cor */
  name: string;
  /** Valor hexadecimal da cor */
  value: string;
  /** Tamanho do swatch */
  size?: "small" | "medium" | "large";
}

/**
 * Componente para exibir amostras de cores do design system
 */
export const ColorSwatch = ({
  name,
  value,
  size = "medium",
}: ColorSwatchProps) => {
  const sizeClasses = {
    small: "w-12 h-12",
    medium: "w-16 h-16",
    large: "w-24 h-24",
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`${sizeClasses[size]} rounded-lg shadow-sm border border-border`}
        style={{ backgroundColor: value }}
        data-color={name}
      />
      <div className="text-center">
        <div className="text-sm font-medium text-text-primary">{name}</div>
        <div className="text-xs font-mono text-text-secondary">{value}</div>
      </div>
    </div>
  );
};
