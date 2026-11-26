import { useState } from 'react'
import type { FormEvent } from 'react'

import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Card from '../ui/Card'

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

  const handleChange = (name: string, value: string) => {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {config.sections.map((section, sectionIndex) => (
        <Card key={section.title || sectionIndex} padding="lg">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-text-primary">
              {section.title}
            </h2>

            {section.description && (
              <p className="mt-1 text-sm text-text-secondary">
                {section.description}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {section.fields.map((field) => {
              const value = values[field.name] ?? ''

              if (field.type === 'select') {
                return (
                  <Select
                    key={field.name}
                    name={field.name}
                    label={field.label}
                    options={field.options ?? []} 
                    required={field.required}
                    helperText={field.helperText}
                    value={value}
                    onChange={(event) =>
                      handleChange(field.name, event.target.value)
                    }
                  />
                )
              }

              if (field.type === 'textarea') {
                return (
                  <div
                    key={field.name}
                    className="space-y-1.5 sm:col-span-2"
                  >
                    <label
                      htmlFor={field.name}
                      className="block text-sm font-medium text-text-primary"
                    >
                      {field.label}
                      {field.required && (
                        <span className="ml-1 text-danger">*</span>
                      )}
                    </label>

                    <textarea
                      id={field.name}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      minLength={field.minLength}
                      maxLength={field.maxLength}
                      value={value}
                      onChange={(event) =>
                        handleChange(field.name, event.target.value)
                      }
                      rows={4}
                      className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />

                    {field.helperText && (
                      <p className="text-xs text-text-secondary">
                        {field.helperText}
                      </p>
                    )}
                  </div>
                )
              }

              return (
                <Input
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  minLength={field.minLength}
                  maxLength={field.maxLength}
                  helperText={field.helperText}
                  value={value}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                />
              )
            })}
          </div>
        </Card>
      ))}

      <div className="flex justify-end">
        <Button type="submit" size="lg">
          {config.submitLabel ?? 'Continue'}
        </Button>
      </div>
    </form>
  )
}