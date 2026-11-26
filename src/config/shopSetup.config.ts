
import type { DynamicFormConfig } from '../types/form.types'

const shopSetupConfig: DynamicFormConfig = {
  title: 'Set up your shop',
  description: 'Tell us a little about your business.',
  submitLabel: 'Create Shop Workspace',

  sections: [
    {
      title: 'Business Information',
      description: 'Enter your basic shop details.',

      fields: [
        {
          name: 'businessName',
          label: 'Business Name',
          type: 'text',
          placeholder: 'Enter your shop name',
          required: true,
        },
        {
          name: 'businessCategory',
          label: 'Business Category',
          type: 'select',
          required: true,
          options: [
            { label: 'Retail Store', value: 'retail' },
            { label: 'Salon & Beauty', value: 'salon' },
            { label: 'Repair Services', value: 'repair' },
            { label: 'Professional Services', value: 'professional' },
            { label: 'Food & Restaurant', value: 'food' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'businessEmail',
          label: 'Business Email',
          type: 'email',
          placeholder: 'business@example.com',
          required: true,
        },
        {
          name: 'businessPhone',
          label: 'Business Phone',
          type: 'tel',
          placeholder: 'Enter mobile number',
          required: true,
        },
      ],
    },

    {
      title: 'Owner Information',
      description: 'Details of the business owner.',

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
          placeholder: 'owner@example.com',
          required: true,
        },
      ],
    },

    {
      title: 'Business Address',
      description: 'Where is your business located?',

      fields: [
        {
          name: 'address',
          label: 'Address',
          type: 'textarea',
          placeholder: 'Enter complete business address',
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

export default shopSetupConfig
