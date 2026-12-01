
import { useRef, useState, type FormEvent } from 'react'

import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Card from '../ui/Card'

import ReviewSummary from './ReviewSummary'
import PostalCodeInput from './PostalCodeInput'
import PhoneInput from './PhoneInput'
import LocationFields from './LocationFields'
import FormStepper from './FormStepper'

import type {
  DynamicFormConfig,
  FormValues,
} from '../../types/form.types'

interface DynamicFormProps {
  config: DynamicFormConfig
  initialValues?: FormValues
  onSubmit: (values: FormValues) => void
}

export default function DynamicForm({
  config,
  initialValues = {},
  onSubmit,
}: DynamicFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [currentStep, setCurrentStep] = useState(0)

  const formRef = useRef<HTMLFormElement>(null)

  // Add a reusable final review step
  const allSteps = [
    ...config.steps,
    {
      id: 'review',
      title: 'Review & Confirm',
      description: 'Verify your information before submitting.',
      sections: [],
    },
  ]

  const isReviewStep = currentStep === config.steps.length

  const currentStepConfig = allSteps[currentStep]

  const handleChange = (name: string, value: string) => {
    setValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))
  }

  const handleNext = () => {
    if (isReviewStep) return

    if (!formRef.current?.reportValidity()) {
      return
    }

    setCurrentStep((previousStep) => previousStep + 1)
  }

  const handlePrevious = () => {
    setCurrentStep((previousStep) =>
      Math.max(0, previousStep - 1)
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!isReviewStep) return

    onSubmit(values)
  }

  if (!currentStepConfig) {
    return <p>No form steps configured.</p>
  }

  return (
    <div className="w-full space-y-8">

      {/* Form Heading */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary">
          {config.title}
        </h2>

        {config.description && (
          <p className="mt-2 text-sm text-text-secondary">
            {config.description}
          </p>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="mx-auto w-full max-w-3xl">
        <FormStepper
          steps={allSteps}
          currentStep={currentStep}
        />
      </div>

      {/* Form Content */}
      <Card padding="lg">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* Current Step Heading */}
          <div>
            <h3 className="text-xl font-semibold text-text-primary">
              {currentStepConfig.title}
            </h3>

            {currentStepConfig.description && (
              <p className="mt-1 text-sm text-text-secondary">
                {currentStepConfig.description}
              </p>
            )}
          </div>

          {/* Review Screen */}
          {isReviewStep ? (
            <ReviewSummary
              config={config}
              values={values}
            />
          ) : (

            /* Existing Dynamic Form Fields */
            <div className="space-y-8">
              {currentStepConfig.sections.map(
                (section, sectionIndex) => (
                  <div
                    key={`${currentStepConfig.id}-${sectionIndex}`}
                  >
                    <div className="mb-5">
                      <h4 className="font-semibold text-text-primary">
                        {section.title}
                      </h4>

                      {section.description && (
                        <p className="mt-1 text-sm text-text-secondary">
                          {section.description}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {section.fields.map((field) => (
                        <div
                          key={field.name}
                          className={
                            field.type === 'textarea' ||
                            field.type === 'location'
                              ? 'md:col-span-2 w-full'
                              : 'w-full'
                          }
                        >
                          {field.type === 'postal' ? (
                            <PostalCodeInput
                              name={field.name}
                              label={field.label}
                              countryCode={
                                values.locationCountry ?? ''
                              }
                              value={values[field.name] ?? ''}
                              onChange={handleChange}
                              required={field.required ?? false}
                            />
                          ) : field.type === 'tel' ? (
                            <PhoneInput
                              name={field.name}
                              label={field.label}
                              values={values}
                              required={field.required}
                              onChange={handleChange}
                            />
                          ) : field.type === 'location' ? (
                            <LocationFields
                              name={field.name}
                              values={values}
                              onChange={handleChange}
                            />
                          ) : field.type === 'date' ? (
                          <div className="space-y-2">
                            <label className="block text-sm font-medium text-text-primary">
                              {field.label}
                              {field.required && (
                                <span className="ml-1 text-danger">*</span>
                              )}
                            </label>

                            <input
                              type="date"
                              name={field.name}
                              value={values[field.name] ?? ''}
                              required={field.required}
                              onChange={(event) =>
                                handleChange(field.name, event.target.value)
                              }
                              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />

                            {field.helperText && (
                              <p className="text-xs text-text-secondary">
                                {field.helperText}
                              </p>
                            )}
                          </div>) : field.type === 'select' ? (
                            <Select
                              name={field.name}
                              label={field.label}
                              options={field.options ?? []}
                              value={values[field.name] ?? ''}
                              required={field.required}
                              helperText={field.helperText}
                              onChange={(event) =>
                                handleChange(
                                  field.name,
                                  event.target.value
                                )
                              }
                            />
                          ) : field.type === 'textarea' ? (
                            <div className="space-y-2">
                              <label className="block text-sm font-medium text-text-primary">
                                {field.label}

                                {field.required && (
                                  <span className="ml-1 text-danger">
                                    *
                                  </span>
                                )}
                              </label>

                              <textarea
                                name={field.name}
                                value={values[field.name] ?? ''}
                                placeholder={field.placeholder}
                                required={field.required}
                                minLength={field.minLength}
                                maxLength={field.maxLength}
                                onChange={(event) =>
                                  handleChange(
                                    field.name,
                                    event.target.value
                                  )
                                }
                                className="min-h-28 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                              />

                              {field.helperText && (
                                <p className="text-xs text-text-secondary">
                                  {field.helperText}
                                </p>
                              )}
                            </div>
                          ) : (
                            <Input
                              name={field.name}
                              label={field.label}
                              type={field.type}
                              value={values[field.name] ?? ''}
                              placeholder={field.placeholder}
                              required={field.required}
                              readOnly={field.readOnly}
                              minLength={field.minLength}
                              maxLength={field.maxLength}
                              helperText={field.helperText}
                              onChange={(event) =>
                                handleChange(field.name, event.target.value)
                              }
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-border pt-6">

            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>

            {isReviewStep ? (
              <Button type="submit">
                Confirm & Submit
              </Button>
            ) : (
              <Button
                type="button"
                onClick={(event) => {
                  event.preventDefault()
                  handleNext()
                }}
              >
                Next
              </Button> 
            )}

          </div>
        </form>
      </Card>
    </div>
  )
}
