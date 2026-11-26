export type FormFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'number'
  | 'url'
  | 'textarea'
  | 'select'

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

export interface DynamicFormConfig {
  title: string
  description?: string
  submitLabel?: string
  sections: FormSectionConfig[]
}

export type FormValues = Record<string, string>