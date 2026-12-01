
import type { Product } from '../types/product.types'
import type { TableColumn } from '../types/table.types'

export const productColumns: TableColumn<Product>[] = [
  {
    key: 'id',
    title: 'ID',
    sortable: true,
  },
  {
    key: 'name',
    title: 'Name',
    sortable: true,
  },
  {
    key: 'sku',
    title: 'SKU',
    sortable: true,
  },
  {
    key: 'type',
    title: 'Type',
    sortable: true,
    render: product => (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
          product.type === 'Product'
            ? 'bg-blue-500/10 text-blue-600'
            : 'bg-purple-500/10 text-purple-600'
        }`}
      >
        {product.type}
      </span>
    ),
  },
  {
    key: 'category',
    title: 'Category',
    sortable: true,
  },
  {
    key: 'price',
    title: 'Price',
    sortable: true,
    render: product =>
      `₹${product.price.toLocaleString('en-IN')}`,
  },
  {
    key: 'status',
    title: 'Status',
    sortable: true,
    render: product => (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
          product.status === 'Active'
            ? 'bg-green-500/10 text-green-600'
            : 'bg-gray-500/10 text-gray-500'
        }`}
      >
        {product.status}
      </span>
    ),
  },
  {
    key: 'createdAt',
    title: 'Created Date',
    sortable: true,
  },
]
