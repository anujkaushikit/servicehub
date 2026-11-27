
import type { DynamicFormConfig } from '../types/form.types'

export const companySetupConfig: DynamicFormConfig = {
  title: 'Create Your Company Workspace',
  description: 'Set up your company information to get started.',
  submitLabel: 'Create Company Workspace',

  steps: [
    {
      id: 'company',
      title: 'Company Details',
      description: 'Basic company information',
      sections: [
        {
          title: 'Company Information',
          fields: [
            {
              name: 'companyName',
              label: 'Company Name',
              type: 'text',
              placeholder: 'Enter company name',
              required: true,
            },
            {
              name: 'industry',
              label: 'Industry',
              type: 'select',
              required: true,
              options: [
                { label: 'IT', value: 'it' },
                { label: 'Manufacturing', value: 'manufacturing' },
                { label: 'Healthcare', value: 'healthcare' },
                { label: 'Education', value: 'education' },
                { label: 'Retail', value: 'retail' },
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
              placeholder: 'Enter company email',
              required: true,
            },
            {
              name: 'companyPhone',
              label: 'Company Phone',
              type: 'tel',
              placeholder: 'Enter company phone',
              required: true,
            },
            {
              name: 'website',
              label: 'Company Website',
              type: 'url',
              placeholder: 'https://example.com',
            },
          ],
        },
      ],
    },

    {
      id: 'admin',
      title: 'Administrator',
      description: 'Primary administrator details',
      sections: [
        {
          title: 'Primary Administrator',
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
              placeholder: 'Enter administrator email',
              required: true,
            },
            {
              name: 'adminPhone',
              label: 'Administrator Phone',
              type: 'tel',
              placeholder: 'Enter administrator phone',
              required: true,
            },
          ],
        },
      ],
    },

    {
      id: 'address',
      title: 'Address',
      description: 'Registered office details',
      sections: [
        {
          title: 'Registered Office Address',
          fields: [
            {
              name: 'location',
              label: 'Business Location',
              type: 'location',
              required: true,
            },
            {
              name: 'address',
              label: 'Street Address',
              type: 'textarea',
              placeholder: 'Enter street address',
              required: true,
            },
            {
              name: 'pincode',
              label: 'Postal / ZIP Code',
              type: 'postal',
              required: false,
              placeholder: 'Enter postal / ZIP code',
            },
          ],
        },
      ],
    },
  ],
}
