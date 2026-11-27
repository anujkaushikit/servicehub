
import type { DynamicFormConfig } from '../types/form.types'

export const shopSetupConfig: DynamicFormConfig = {
  title: 'Create Your Shop Workspace',
  description: 'Set up your shop details to get started.',
  submitLabel: 'Create Shop Workspace',

  steps: [
    {
      id: 'business',
      title: 'Business Details',
      description: 'Basic shop information',
      sections: [
        {
          title: 'Business Information',
          fields: [
            {
              name: 'businessName',
              label: 'Business Name',
              type: 'text',
              placeholder: 'Enter business name',
              required: true,
            },
            {
              name: 'businessCategory',
              label: 'Business Category',
              type: 'select',
              required: true,
              options: [
                { label: 'Retail', value: 'retail' },
                { label: 'Salon', value: 'salon' },
                { label: 'Repair', value: 'repair' },
                { label: 'Professional Services', value: 'professional' },
                { label: 'Food', value: 'food' },
                { label: 'Other', value: 'other' },
              ],
            },
            {
              name: 'businessEmail',
              label: 'Business Email',
              type: 'email',
              placeholder: 'Enter business email',
              required: true,
            },
            {
              name: 'businessPhone',
              label: 'Business Phone',
              type: 'tel',
              placeholder: 'Enter business phone',
              required: true,
            },
          ],
        },
      ],
    },

    {
      id: 'owner',
      title: 'Owner Details',
      description: 'Primary owner information',
      sections: [
        {
          title: 'Owner Information',
          fields: [
            {
              name: 'ownerName',
              label: 'Owner Name',
              type: 'text',
              placeholder: 'Enter owner name',
              required: true,
            },
            {
              name: 'ownerEmail',
              label: 'Owner Email',
              type: 'email',
              placeholder: 'Enter owner email',
              required: true,
            },
          ],
        },
      ],
    },

    {
      id: 'address',
      title: 'Address',
      description: 'Shop location details',
      sections: [
        {
          title: 'Business Address',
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
