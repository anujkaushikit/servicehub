
import type { DynamicFormConfig } from '../types/form.types'

export const customerFormConfig: DynamicFormConfig = {
  title: 'Add New Customer',
  description: 'Enter customer details to create a new customer record.',
  submitLabel: 'Create Customer',

  steps: [
    {
      id: 'customer-details',
      title: 'Customer Details',
      description: 'Enter the customer personal information.',
      sections: [
        {
          title: 'Personal Information',
          fields: [
            {
              name: 'name',
              label: 'Customer Name',
              type: 'text',
              required: true,
              minLength: 2,
              maxLength: 100,
            },
            {
              name: 'email',
              label: 'Email Address',
              type: 'email',
              required: true,
            },
            {
              name: 'phone',
              label: 'Phone Number',
              type: 'tel',
              required: true,
            },
          ],
        },
      ],
    },
    {
      id: 'business-details',
      title: 'Business Details',
      description: 'Enter company and customer status information.',
      sections: [
        {
          title: 'Company Information',
          fields: [
            {
              name: 'company',
              label: 'Company Name',
              type: 'text',
              maxLength: 150,
            },
            {
              name: 'status',
              label: 'Customer Status',
              type: 'select',
              required: true,
              options: [
                { label: 'Active', value: 'Active' },
                { label: 'Inactive', value: 'Inactive' },
                { label: 'Lead', value: 'Lead' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
