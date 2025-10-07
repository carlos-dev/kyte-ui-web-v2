import React from 'react';
import { cn } from '../utils/cn';

export interface RadioProps {
  /** Valor único para o radio button */
  value: string;
  /** Nome do grupo de radio buttons */
  name: string;
  /** Se o radio está selecionado */
  checked?: boolean;
  /** Se o radio está desabilitado */
  disabled?: boolean;
  /** Texto do label */
  label?: string;
  /** Tamanho do radio button */
  size?: 'small' | 'medium' | 'large';
  /** Callback quando o valor muda */
  onChange?: (value: string) => void;
  /** Classe CSS adicional */
  className?: string;
  /** ID para acessibilidade */
  id?: string;
}

/**
 * Componente Radio Button baseado no design do Figma
 * Suporta todos os estados: normal, checked, disabled, checked+disabled
 */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({
    value,
    name,
    checked = false,
    disabled = false,
    label,
    size = 'medium',
    onChange,
    className,
    id,
    ...props
  }, ref) => {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!disabled && onChange) {
        onChange(event.target.value);
      }
    };

    const sizeClasses = {
      small: 'w-3 h-3',
      medium: 'w-4 h-4',
      large: 'w-5 h-5',
    };

    const labelSizeClasses = {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg',
    };

    // Estados baseados no design do Figma
    const getRadioStyles = () => {
      if (checked && disabled) {
        // checked=yes, disable=yes
        return {
          outer: 'bg-[#d5f6ee]',
          middle: 'bg-white',
          inner: 'bg-[#d5f6ee]',
        };
      }
      
      if (checked && !disabled) {
        // checked=yes, disable=no  
        return {
          outer: 'bg-[#2dd2ad]',
          middle: 'bg-[#d5f6ee]',
          inner: 'bg-[#2dd2ad]',
        };
      }
      
      if (!checked && disabled) {
        // checked=no, disable=yes
        return {
          outer: 'bg-[rgba(21,24,30,0.04)]',
          middle: '',
          inner: '',
        };
      }
      
      // checked=no, disable=no (default)
      return {
        outer: 'bg-[rgba(21,24,30,0.04)] border border-[rgba(21,24,30,0.24)]',
        middle: '',
        inner: '',
      };
    };

    const styles = getRadioStyles();

    return (
      <label 
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer',
          disabled && 'cursor-not-allowed opacity-60',
          className
        )}
        htmlFor={id}
      >
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            value={value}
            name={name}
            checked={checked}
            disabled={disabled}
            onChange={handleChange}
            className="sr-only"
            id={id}
            {...props}
          />
          
          {/* Outer circle */}
          <div 
            className={cn(
              'rounded-full shrink-0 transition-all duration-200',
              sizeClasses[size],
              styles.outer,
              !disabled && 'hover:shadow-sm',
              !disabled && checked && 'hover:bg-[#1f8f75]'
            )}
          >
            {/* Middle circle - only when checked */}
            {checked && (
              <div 
                className={cn(
                  'absolute rounded-full',
                  'inset-[12.5%]', // 12.5% = 2px for 16px container
                  styles.middle
                )}
              >
                {/* Inner circle - only when checked */}
                <div 
                  className={cn(
                    'absolute rounded-full',
                    'inset-1/4', // 25% = 1px for 8px container  
                    styles.inner
                  )}
                />
              </div>
            )}
          </div>
        </div>
        
        {/* Label */}
        {label && (
          <span 
            className={cn(
              'select-none font-medium',
              labelSizeClasses[size],
              disabled ? 'text-[rgba(21,24,30,0.38)]' : 'text-[rgba(21,24,30,0.8)]'
            )}
          >
            {label}
          </span>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

export default Radio;
