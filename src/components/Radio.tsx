import React, { forwardRef } from "react";
import { cn } from "../utils/cn";

export interface RadioProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, disabled, checked, ...props }, ref) => {
    const base =
      "relative flex items-center justify-center w-4 h-4 rounded-full transition-colors";
    let style = "";
    if (disabled && checked) {
      style = "border-[1.2px] border-primary-container bg-neutral-white";
    } else if (disabled && !checked) {
      style = "bg-surface-light";
    } else if (checked) {
      style = "border-[1.2px] border-primary-default bg-neutral-white";
    } else {
      style = "border-[1.2px] border-border-disabled bg-surface-light";
    }

    return (
      <label
        className={cn(
          "inline-flex items-center cursor-pointer gap-2 select-none",
          disabled && "opacity-60 cursor-not-allowed",
          className
        )}
      >
        <span className={cn(base, style)}>
          {checked && (
            <span
              className={cn(
                "absolute left-1/2 top-1/2 w-2.5 h-2.5 rounded-full",
                disabled ? "bg-primary-container" : "bg-primary-default",
                "-translate-x-1/2 -translate-y-1/2"
              )}
            />
          )}
        </span>
        <input
          type="radio"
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

Radio.displayName = "Radio";

export { Radio };
