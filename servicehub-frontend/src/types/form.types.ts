export type FormFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'number'
  | 'date'
  | 'url'
  | 'textarea'
  | 'select'
  | 'location'
  | 'postal'

export interface FormOption {
  label: string
  value: string
}

export interface FormFieldConfig {
  name: string
  label: string
  type: FormFieldType
  placeholder?: string
  required?: boolean
  readOnly?: boolean
  helperText?: string
  options?: FormOption[]
  minLength?: number
  maxLength?: number
}

export interface FormSectionConfig {
  title: string
  description?: string
  fields: FormFieldConfig[]
}

export interface FormStepConfig {
  id: string
  title: string
  description?: string
  sections: FormSectionConfig[]
}

export interface DynamicFormConfig {
  title: string
  description?: string
  submitLabel?: string
  steps: FormStepConfig[]
}

export type FormValues = Record<string, string>