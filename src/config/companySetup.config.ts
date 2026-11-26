
import type { DynamicFormConfig } from '../types/form.types'

const companySetupConfig: DynamicFormConfig = {
  title: 'Set up your company',
  description: 'Create your company workspace on ServiceHub.',
  submitLabel: 'Create Company Workspace',

  sections: [
    {
      title: 'Company Information',
      description: 'Enter your organisation details.',

      fields: [
        {
          name: 'companyName',
          label: 'Company Name',
          type: 'text',
          placeholder: 'Enter registered company name',
          required: true,
        },
        {
          name: 'industry',
          label: 'Industry',
          type: 'select',
          required: true,
          options: [
            { label: 'Information Technology', value: 'it' },
            { label: 'Manufacturing', value: 'manufacturing' },
            { label: 'Healthcare', value: 'healthcare' },
            { label: 'Education', value: 'education' },
            { label: 'Retail & E-commerce', value: 'retail' },
            { label: 'Construction', value: 'construction' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'companySize',
          label: 'Company Size',
          type: 'select',
          required: true,
          options: [
            { label: '1–10 Employees', value: '1-10' },
            { label: '11–50 Employees', value: '11-50' },
            { label: '51–200 Employees', value: '51-200' },
            { label: '201–500 Employees', value: '201-500' },
            { label: '501–1000 Employees', value: '501-1000' },
            { label: '1000+ Employees', value: '1000+' },
          ],
        },
        {
          name: 'companyEmail',
          label: 'Company Email',
          type: 'email',
          placeholder: 'info@company.com',
          required: true,
        },
        {
          name: 'companyPhone',
          label: 'Company Phone',
          type: 'tel',
          placeholder: 'Enter company contact number',
          required: true,
        },
        {
          name: 'website',
          label: 'Company Website',
          type: 'url',
          placeholder: 'https://www.company.com',
        },
      ],
    },

    {
      title: 'Primary Administrator',
      description: 'Details of the person managing this workspace.',

      fields: [
        {
          name: 'adminName',
          label: 'Administrator Name',
          type: 'text',
          placeholder: 'Enter administrator name',
          required: true,
        },
        {
          name: 'adminEmail',
          label: 'Administrator Email',
          type: 'email',
          placeholder: 'admin@company.com',
          required: true,
        },
        {
          name: 'adminPhone',
          label: 'Administrator Phone',
          type: 'tel',
          placeholder: 'Enter mobile number',
          required: true,
        },
      ],
    },

    {
      title: 'Registered Office Address',
      description: 'Enter your company office address.',

      fields: [
        {
          name: 'address',
          label: 'Address',
          type: 'textarea',
          placeholder: 'Enter complete office address',
          required: true,
        },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          placeholder: 'Enter city',
          required: true,
        },
        {
          name: 'state',
          label: 'State',
          type: 'text',
          placeholder: 'Enter state',
          required: true,
        },
        {
          name: 'pincode',
          label: 'PIN Code',
          type: 'text',
          placeholder: 'Enter PIN code',
          required: true,
        },
      ],
    },
  ],
}

export default companySetupConfig
