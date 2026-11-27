
import { useState } from 'react'
import { validate } from 'postal-codes-js'

interface PostalCodeInputProps {
  name: string
  label: string
  countryCode: string
  value: string
  onChange: (name: string, value: string) => void
  required?: boolean
}

export default function PostalCodeInput({
  name,
  label,
  countryCode,
  value,
  onChange,
  required = false,
}: PostalCodeInputProps) {
  const [error, setError] = useState('')

  const validateValue = (postalCode: string) => {
    if (!postalCode.trim()) {
      return required ? 'Postal code is required.' : ''
    }

    if (!countryCode) {
      return 'Please select a country first.'
    }

    const result = validate(countryCode, postalCode.trim())

    return result === true ? '' : String(result)
  }

  const handleChange = (nextValue: string) => {
    const nextError = validateValue(nextValue)

    setError(nextError)
    onChange(name, nextValue)
  }

  const handleBlur = () => {
    setError(validateValue(value))
  }

  return (
    <div className="w-full space-y-1.5">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-text-primary"
      >
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
        {!required && (
          <span className="ml-1 text-text-secondary">(Optional)</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type="text"
        value={value}
        required={required}
        disabled={!countryCode}
        placeholder="Enter postal / ZIP code"
        autoComplete="postal-code"
        onChange={(event) => handleChange(event.target.value)}
        onBlur={handleBlur}
        className={`h-[42px] w-full rounded-lg border bg-surface px-3 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-danger' : 'border-border'
        }`}
      />

      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : (
        <p className="text-xs text-text-secondary">
          {countryCode
            ? 'Enter the postal code for the selected country.'
            : 'Select a country first.'}
        </p>
      )}
    </div>
  )
}
