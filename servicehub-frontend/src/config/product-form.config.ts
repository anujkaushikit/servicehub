
import type { DynamicFormConfig } from '../types/form.types'

export const productFormConfig: DynamicFormConfig = {
  title: 'Add New Product or Service',
  description: 'Enter the product or service information.',
  submitLabel: 'Save Product',

  steps: [
    {
      id: 'product-details',
      title: 'Basic Information',
      description: 'Enter basic product or service details.',
      sections: [
        {
          title: 'Product / Service Details',
          fields: [
            {
              name: 'name',
              label: 'Name',
              type: 'text',
              placeholder: 'Enter product or service name',
              required: true,
              minLength: 2,
              maxLength: 150,
            },
            {
              name: 'sku',
              label: 'SKU / Service Code',
              type: 'text',
              placeholder: 'Enter unique code',
              required: true,
              maxLength: 50,
            },
            {
              name: 'type',
              label: 'Type',
              type: 'select',
              required: true,
              options: [
                { label: 'Product', value: 'Product' },
                { label: 'Service', value: 'Service' },
              ],
            },
            {
              name: 'category',
              label: 'Category',
              type: 'text',
              placeholder: 'Enter category',
              required: true,
              maxLength: 100,
            },
            {
              name: 'description',
              label: 'Description',
              type: 'textarea',
              placeholder: 'Enter product or service description',
              maxLength: 500,
            },
          ],
        },
      ],
    },
    {
      id: 'pricing-status',
      title: 'Pricing & Status',
      description: 'Set pricing and availability.',
      sections: [
        {
          title: 'Pricing Information',
          fields: [
            {
              name: 'price',
              label: 'Price (₹)',
              type: 'number',
              placeholder: 'Enter price',
              required: true,
            },
            {
              name: 'status',
              label: 'Status',
              type: 'select',
              required: true,
              options: [
                { label: 'Active', value: 'Active' },
                { label: 'Inactive', value: 'Inactive' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
