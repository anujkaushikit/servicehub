
import { useMemo } from 'react'
import { Country, State, City } from 'country-state-city'

import Select from '../ui/Select'
import type { FormValues } from '../../types/form.types'

interface LocationFieldsProps {
  name: string
  values: FormValues
  onChange: (name: string, value: string) => void
}

export default function LocationFields({
  name,
  values,
  onChange,
}: LocationFieldsProps) {
  const countryKey = `${name}Country`
  const stateKey = `${name}State`
  const cityKey = `${name}City`

  const selectedCountry = values[countryKey] ?? ''
  const selectedState = values[stateKey] ?? ''
  const selectedCity = values[cityKey] ?? ''

  const countries = useMemo(
    () =>
      Country.getAllCountries().map((country) => ({
        label: country.name,
        value: country.isoCode,
      })),
    []
  )

  const states = useMemo(
    () =>
      selectedCountry
        ? State.getStatesOfCountry(selectedCountry).map((state) => ({
            label: state.name,
            value: state.isoCode,
          }))
        : [],
    [selectedCountry]
  )

  const cities = useMemo(
    () =>
      selectedCountry && selectedState
        ? City.getCitiesOfState(selectedCountry, selectedState).map(
            (city) => ({
              label: city.name,
              value: city.name,
            })
          )
        : [],
    [selectedCountry, selectedState]
  )

  return (
    <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
      <Select
        label="Country"
        name={countryKey}
        options={countries}
        value={selectedCountry}
        required
        onChange={(event) => {
          onChange(countryKey, event.target.value)
          onChange(stateKey, '')
          onChange(cityKey, '')
        }}
      />

      <Select
        label="State / Province / Region"
        name={stateKey}
        options={states}
        value={selectedState}
        required
        disabled={!selectedCountry || states.length === 0}
        onChange={(event) => {
          onChange(stateKey, event.target.value)
          onChange(cityKey, '')
        }}
      />

      <Select
        label="City"
        name={cityKey}
        options={cities}
        value={selectedCity}
        required
        disabled={!selectedState || cities.length === 0}
        onChange={(event) => onChange(cityKey, event.target.value)}
      />

      {selectedCountry && states.length === 0 && (
        <p className="text-xs text-text-secondary md:col-span-3">
          State or province data is not available for this country.
        </p>
      )}

      {selectedState && cities.length === 0 && (
        <p className="text-xs text-text-secondary md:col-span-3">
          City data is not available for this region.
        </p>
      )}
    </div>
  )
}
