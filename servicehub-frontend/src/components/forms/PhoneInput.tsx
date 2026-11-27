
import { useMemo, useRef } from 'react'
import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  type CountryCode,
} from 'libphonenumber-js'

import Select from '../ui/Select'
import type { FormValues } from '../../types/form.types'

interface PhoneInputProps {
  name: string
  label: string
  values: FormValues
  onChange: (name: string, value: string) => void
  required?: boolean
}

export default function PhoneInput({
  name,
  label,
  values,
  onChange,
  required = false,
}: PhoneInputProps) {
  const countryKey = `${name}Country`

  const selectedCountry = values[countryKey] ?? ''
  const phoneValue = values[name] ?? ''

  const inputRef = useRef<HTMLInputElement>(null)

  const countryOptions = useMemo(() => {
    const displayNames = new Intl.DisplayNames(['en'], {
      type: 'region',
    })

    return getCountries()
      .map((country) => ({
        label: `${displayNames.of(country)} (+${getCountryCallingCode(country)})`,
        value: country,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [])

  const handlePhoneChange = (value: string) => {
    if (!selectedCountry) return

    const formatted = new AsYouType(
      selectedCountry as CountryCode
    ).input(value)

    onChange(name, formatted)

    const valid =
      !formatted ||
      isValidPhoneNumber(
        formatted,
        selectedCountry as CountryCode
      )

    inputRef.current?.setCustomValidity(
      valid ? '' : 'Enter a valid phone number for the selected country.'
    )
  }

  const handleCountryChange = (country: string) => {
    onChange(countryKey, country)
    onChange(name, '')

    inputRef.current?.setCustomValidity('')
  }


  return (
    <div className="w-full space-y-2">
      <label className="block text-sm font-medium text-text-primary">
        {label}
        {required && (
          <span className="ml-1 text-danger">*</span>
        )}
      </label>

      <div className="flex w-full items-stretch gap-2">
        <div className="w-[42%] min-w-0">
          <Select
            label="Country"
            name={countryKey}
            options={countryOptions}
            value={selectedCountry}
            required
            hideLabel
            hideRequiredIndicator
            onChange={(event) =>
                handleCountryChange(event.target.value)
            }
            />
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-medium text-text-secondary">
            {selectedCountry
              ? `+${getCountryCallingCode(selectedCountry as CountryCode)}`
              : '+--'}
          </div>

          <input
            ref={inputRef}
            type="tel"
            name={name}
            value={phoneValue}
            required={required}
            disabled={!selectedCountry}
            placeholder="Enter phone number"
            onChange={(event) =>
              handlePhoneChange(event.target.value)
            }
            className="h-full h-[42px] w-full rounded-lg border border-border bg-surface py-2.5 pl-12 pr-3 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>

      <p className="text-xs text-text-secondary">
        {selectedCountry
          ? `International calling code: +${getCountryCallingCode(selectedCountry as CountryCode)}`
          : 'Select a country to enter a phone number.'}
      </p>
    </div>
  )
}
