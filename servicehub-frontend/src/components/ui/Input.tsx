  
import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  helperText?: string
}

export default function Input({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}: InputProps) {

  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className="w-full space-y-1.5">

      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={`
          w-full rounded-lg border bg-surface px-4 py-2.5
          text-sm text-text-primary outline-none
          placeholder:text-text-secondary
          focus:border-primary focus:ring-2 focus:ring-primary/20
          disabled:cursor-not-allowed disabled:opacity-50
          ${error ? 'border-danger' : 'border-border'}
          ${className}
        `}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` :
          helperText ? `${inputId}-helper` : undefined
        }
        {...props}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="text-sm text-danger"
        >
          {error}
        </p>
      )}

      {!error && helperText && (
        <p
          id={`${inputId}-helper`}
          className="text-xs text-text-secondary"
        >
          {helperText}
        </p>
      )}

    </div>
  )
}
