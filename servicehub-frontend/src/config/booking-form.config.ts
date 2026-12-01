
import type { DynamicFormConfig } from '../types/form.types'
import { customersData } from './customers.config'
import { productsData } from './products.config'

export const bookingFormConfig: DynamicFormConfig = {
  title: 'Create New Booking',
  description: 'Enter the details to create a new booking.',
  submitLabel: 'Create Booking',

  steps: [
    {
      id: 'booking-details',
      title: 'Booking Details',
      description: 'Select the customer and product or service.',
      sections: [
        {
          title: 'Customer & Item Information',
          description: 'Choose the customer and booking item.',
          fields: [
            {
              name: 'customerId',
              label: 'Customer',
              type: 'select',
              required: true,
              options: customersData.map((customer) => ({
                label: customer.name,
                value: customer.id,
              })),
            },
            {
              name: 'itemId',
              label: 'Product / Service',
              type: 'select',
              required: true,
              options: productsData.map((product) => ({
                label: `${product.name} (${product.type})`,
                value: product.id,
              })),
            },
            {
              name: 'bookingDate',
              label: 'Booking Date',
              type: 'text',
              placeholder: 'YYYY-MM-DD',
              required: true,
            },
            {
              name: 'bookingTime',
              label: 'Booking Time',
              type: 'text',
              placeholder: 'HH:MM (24-hour format)',
              required: true,
            },
          ],
        },
      ],
    },
    {
      id: 'assignment-payment',
      title: 'Assignment & Payment',
      description: 'Assign a team member and enter booking details.',
      sections: [
        {
          title: 'Assignment Information',
          fields: [
            {
              name: 'assignedTo',
              label: 'Assigned Team Member',
              type: 'text',
              placeholder: 'Enter team member name',
              required: true,
            },
            {
              name: 'amount',
              label: 'Booking Amount (₹)',
              type: 'number',
              placeholder: 'Enter booking amount',
              required: true,
            },
            {
              name: 'status',
              label: 'Booking Status',
              type: 'select',
              required: true,
              options: [
                { label: 'Pending', value: 'Pending' },
                { label: 'Confirmed', value: 'Confirmed' },
                { label: 'Completed', value: 'Completed' },
                { label: 'Cancelled', value: 'Cancelled' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'additional-information',
      title: 'Additional Information',
      description: 'Add any additional booking notes.',
      sections: [
        {
          title: 'Booking Notes',
          fields: [
            {
              name: 'notes',
              label: 'Notes',
              type: 'textarea',
              placeholder: 'Enter booking notes...',
              maxLength: 500,
            },
          ],
        },
      ],
    },
  ],
}
