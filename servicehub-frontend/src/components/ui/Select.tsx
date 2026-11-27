
import type { SelectHTMLAttributes } from 'react'
import type { FormOption } from '../../types/form.types'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: FormOption[]
  error?: string
  helperText?: string
  hideLabel?: boolean
  hideRequiredIndicator?: boolean
}

export default function Select({
  label,
  options,
  error,
  helperText,
  hideLabel = false,
  hideRequiredIndicator = false,
  id,
  className = '',
  ...props
}: SelectProps) {
  const selectId = id || props.name

  return (
    <div className="w-full space-y-1.5">
      {!hideLabel && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-text-primary"
        >
          {label}

          {props.required && !hideRequiredIndicator && (
            <span className="ml-1 text-danger">*</span>
          )}
        </label>
      )}

      <select
        id={selectId}
        className={`h-[42px] w-full rounded-lg border bg-surface px-3 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 ${
          error ? 'border-danger' : 'border-border'
        } ${className}`}
        {...props}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-xs text-danger">{error}</p>
      )}

      {!error && helperText && (
        <p className="text-xs text-text-secondary">
          {helperText}
        </p>
      )}
    </div>
  )
}
