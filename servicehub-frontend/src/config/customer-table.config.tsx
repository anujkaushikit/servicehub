
import type { TableColumn } from '../types/table.types'
import type { Customer } from '../types/customer.types'

export const customerColumns: TableColumn<Customer>[] = [
  {
    key: 'id',
    title: 'Customer ID',
    sortable: true,
  },
  {
    key: 'name',
    title: 'Customer Name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
  },
  {
    key: 'phone',
    title: 'Phone',
  },
  {
    key: 'company',
    title: 'Company',
    sortable: true,
  },
  {
    key: 'status',
    title: 'Status',
    sortable: true,
    render: (customer) => {
      const statusStyles = {
        Active: 'bg-green-100 text-green-700',
        Inactive: 'bg-gray-100 text-gray-600',
        Lead: 'bg-blue-100 text-blue-700',
      }

      return (
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[customer.status]}`}
        >
          {customer.status}
        </span>
      )
    },
  },
  {
    key: 'createdAt',
    title: 'Created Date',
    sortable: true,
  },
]
