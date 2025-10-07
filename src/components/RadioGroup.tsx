import React from 'react';
import { Radio } from './Radio';
import type { RadioProps } from './Radio';
import { cn } from '../utils/cn';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Nome do grupo de radio buttons */
  name: string;
  /** Valor selecionado */
  value?: string;
  /** Valor padrão */
  defaultValue?: string;
  /** Lista de opções */
  options: RadioOption[];
  /** Orientação do grupo */
  orientation?: 'vertical' | 'horizontal';
  /** Tamanho dos radio buttons */
  size?: RadioProps['size'];
  /** Se todo o grupo está desabilitado */
  disabled?: boolean;
  /** Callback quando o valor muda */
  onChange?: (value: string) => void;
  /** Classe CSS adicional */
  className?: string;
  /** Label do grupo */
  label?: string;
  /** Texto de ajuda */
  helperText?: string;
  /** Se é obrigatório */
  required?: boolean;
}

/**
 * Componente RadioGroup para agrupar múltiplos Radio buttons
 * Facilita o gerenciamento de estado e acessibilidade
 */
export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({
    name,
    value,
    defaultValue,
    options,
    orientation = 'vertical',
    size = 'medium',
    disabled = false,
    onChange,
    className,
    label,
    helperText,
    required = false,
    ...props
  }, ref) => {
    const [selectedValue, setSelectedValue] = React.useState(value || defaultValue || '');

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    const handleChange = (newValue: string) => {
      if (value === undefined) {
        setSelectedValue(newValue);
      }
      onChange?.(newValue);
    };

    return (
      <div 
        ref={ref}
        className={cn('flex flex-col gap-2', className)}
        role="radiogroup"
        aria-labelledby={label ? `${name}-label` : undefined}
        aria-required={required}
        {...props}
      >
        {/* Group Label */}
        {label && (
          <label
            id={`${name}-label`}
            className={cn(
              'text-sm font-medium text-[rgba(21,24,30,0.8)]',
              disabled && 'text-[rgba(21,24,30,0.38)]'
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        {/* Radio Options */}
        <div 
          className={cn(
            'flex gap-4',
            orientation === 'vertical' ? 'flex-col gap-3' : 'flex-row flex-wrap'
          )}
        >
          {options.map((option) => (
            <Radio
              key={option.value}
              id={`${name}-${option.value}`}
              name={name}
              value={option.value}
              label={option.label}
              checked={selectedValue === option.value}
              disabled={disabled || option.disabled}
              size={size}
              onChange={handleChange}
            />
          ))}
        </div>

        {/* Helper Text */}
        {helperText && (
          <p 
            className={cn(
              'text-xs',
              disabled ? 'text-[rgba(21,24,30,0.38)]' : 'text-[rgba(21,24,30,0.6)]'
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';

export default RadioGroup;
