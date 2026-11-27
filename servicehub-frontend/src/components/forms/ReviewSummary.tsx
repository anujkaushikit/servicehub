
import { Country, State } from 'country-state-city'
import type {
  DynamicFormConfig,
  FormValues,
} from '../../types/form.types'

interface ReviewSummaryProps {
  config: DynamicFormConfig
  values: FormValues
}

export default function ReviewSummary({
  config,
  values,
}: ReviewSummaryProps) {
    
    
const getDisplayValue = (name: string, type: string) => {
  if (type === 'location') {
    const countryCode = values[`${name}Country`]
    const stateCode = values[`${name}State`]
    const city = values[`${name}City`]

    const country = countryCode
      ? Country.getCountryByCode(countryCode)?.name
      : ''

    const state =
      countryCode && stateCode
        ? State.getStateByCodeAndCountry(
            stateCode,
            countryCode
          )?.name
        : ''

    return [city, state, country]
      .filter(Boolean)
      .join(', ') || 'Not provided'
  }

  const value = values[name]?.trim()

  if (!value) return 'Not provided'

  if (type === 'tel') {
    const countryCode = values[`${name}Country`]

    if (!countryCode) return value

    const callingCode = Country.getCountryByCode(
      countryCode
    )?.phonecode

    return callingCode
      ? `+${callingCode} ${value}`
      : value
  }

  return value
}


  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary">
          Review Your Information
        </h3>
        <p className="mt-1 text-sm text-text-secondary">
          Please verify all details before submitting your setup.
        </p>
      </div>

      {config.steps.map((step) => (
        <div
          key={step.id}
          className="overflow-hidden rounded-xl border border-border bg-surface"
        >
          <div className="border-b border-border bg-background px-5 py-3">
            <h4 className="font-semibold text-text-primary">
              {step.title}
            </h4>
            {step.description && (
              <p className="mt-1 text-xs text-text-secondary">
                {step.description}
              </p>
            )}
          </div>

          <div className="space-y-5 p-5">
            {step.sections.map((section) => (
              <div key={section.title}>
                <h5 className="mb-3 text-sm font-semibold text-text-primary">
                  {section.title}
                </h5>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {section.fields.map((field) => {
                    const displayValue = getDisplayValue(
                      field.name,
                      field.type
                    )

                    return (
                      <div
                        key={field.name}
                        className="min-w-0"
                      >
                        <p className="text-xs text-text-secondary">
                          {field.label}
                        </p>

                        <p className="mt-1 break-words text-sm font-medium text-text-primary">
                          {displayValue}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
