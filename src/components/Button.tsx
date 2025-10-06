import React, { forwardRef } from "react";
import { cn } from "../utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Tipo do botão baseado no Figma */
  buttonType?: "primary" | "secondary";
  /** Variante visual do botão */
  variant?: "filled" | "outline" | "ghost";
  /** Tamanho do botão */
  size?: "sm" | "md" | "lg";
  /** Texto do botão */
  children?: React.ReactNode;
  /** Ícone antes do texto */
  startIcon?: React.ReactNode;
  /** Ícone depois do texto */
  endIcon?: React.ReactNode;
  /** Estado loading */
  loading?: boolean;
  /** Componente de loading customizado */
  loadingComponent?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      buttonType = "primary",
      variant = "filled",
      size = "md",
      disabled,
      children,
      startIcon,
      endIcon,
      loading = false,
      loadingComponent,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    // Base classes com font Graphik Medium como no Figma
    const baseClasses =
      "inline-flex items-center justify-center gap-3 font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed text-base leading-normal font-normal";

    // Variant classes baseadas nos valores exatos do Figma usando CSS variables
    const getVariantClasses = () => {
      if (buttonType === "primary") {
        return {
          filled:
            "bg-primary-default text-white hover:bg-primary-hover disabled:bg-surface-light disabled:text-text-disabled disabled:cursor-not-allowed",
          outline:
            "border-[1.2px] border-primary-default text-primary-default bg-transparent hover:bg-surface-hover hover:border-primary-hover hover:text-primary-hover active:bg-surface-hover disabled:border-border-disabled disabled:text-text-disabled disabled:cursor-not-allowed",
          ghost:
            "text-primary-default bg-transparent hover:bg-primary-container hover:text-primary-hover active:bg-primary-container disabled:text-text-disabled disabled:cursor-not-allowed",
        };
      } else {
        // Secondary styles from Figma
        return {
          filled:
            "bg-surface-light text-text-primary-layer hover:bg-surface-hover disabled:bg-surface-light disabled:text-text-disabled disabled:cursor-not-allowed",
          outline:
            "border-[1.2px] border-border-default text-text-primary-layer bg-transparent hover:bg-surface-hover active:bg-surface-hover disabled:border-border-disabled disabled:text-text-disabled disabled:cursor-not-allowed",
          ghost:
            "text-text-primary-layer bg-transparent hover:bg-surface-hover active:bg-surface-hover disabled:text-text-disabled disabled:cursor-not-allowed",
        };
      }
    };

    const variantClasses = getVariantClasses();

    // Size classes baseadas no Figma (px-16px py-8px, border/radius-8: 8px)
    const sizeClasses = {
      sm: "h-10 px-3 py-1.5 text-sm rounded-[8px]", // Menor
      md: "px-4 py-2 text-base rounded-[8px] min-h-[48px]", // Figma: px-16px py-8px, min-height 48px
      lg: "h-14 px-8 py-4 text-lg rounded-[8px]", // Maior
    };

    const buttonClasses = cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    return (
      <button
        className={buttonClasses}
        ref={ref}
        disabled={isDisabled}
        {...props}
      >
        {loading &&
          (loadingComponent || (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ))}
        {!loading && startIcon && (
          <span className="flex items-center justify-center w-5 h-5">
            {startIcon}
          </span>
        )}
        <span>{children}</span>
        {!loading && endIcon && (
          <span className="flex items-center justify-center w-5 h-5">
            {endIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
