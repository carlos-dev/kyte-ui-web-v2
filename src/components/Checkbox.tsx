import React, { forwardRef } from "react";
import { cn } from "../utils/cn";

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, disabled, checked, ...props }, ref) => {
    const boxBase =
      "relative flex items-center justify-center w-4 h-4 rounded-[4px] transition-colors";
    let boxStyle = "";
    if (disabled && checked) {
      boxStyle = "bg-border-disabled";
    } else if (disabled && !checked) {
      boxStyle = "bg-surface-light";
    } else if (checked) {
      boxStyle = "bg-primary-default";
    } else {
      boxStyle = "bg-neutral-white";
    }

    return (
      <label
        className={cn(
          "inline-flex items-center cursor-pointer gap-2 select-none",
          disabled && "opacity-60 cursor-not-allowed",
          className
        )}
      >
        <span className={cn(boxBase, boxStyle)}>
          {checked && (
            <svg
              className="w-2 h-2 text-white"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 6.5L5.5 9L9 3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {/* Borda para o estado normal */}
          {!checked && !disabled && (
            <span className="absolute inset-0 pointer-events-none rounded-[4px] border-[0.8px] border-border-disabled" />
          )}
        </span>
        <input
          type="checkbox"
          ref={ref}
          checked={checked}
          disabled={disabled}
          className="sr-only"
          {...props}
        />
        {label && (
          <span className="text-text-primary-layer text-base">{label}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
