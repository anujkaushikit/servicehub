
import { useState } from 'react'
import {
  Plus,
  ArrowLeft,
  Pencil,
  Eye,
  Trash2,
  Download,
} from 'lucide-react'

import DataTable from '../data-table/DataTable'
import DynamicForm from '../forms/DynamicForm'
import StatCard from '../dashboard/StatCard'
import Button from '../ui/Button'

import { productsData } from '../../config/products.config'
import { productColumns } from '../../config/product-table.config'
import { productFormConfig } from '../../config/product-form.config'

import type {
  Product,
  ProductTypeFilter,
  ProductStatusFilter,
} from '../../types/product.types'

import type { FormValues } from '../../types/form.types'
import type { DashboardStat } from '../../types/dashboard.types'
import type { TableAction } from '../../types/table.types'

import { exportToCsv } from '../../utils/exportToCsv'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(productsData)

  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null)

  const [typeFilter, setTypeFilter] = useState<ProductTypeFilter>('All')
  const [statusFilter, setStatusFilter] = useState<ProductStatusFilter>('All')
  const [searchTerm, setSearchTerm] = useState('')

  // Dashboard statistics
  const totalProducts = products.filter(p => p.type === 'Product').length
  const totalServices = products.filter(p => p.type === 'Service').length
  const activeItems = products.filter(p => p.status === 'Active').length
  const inactiveItems = products.filter(p => p.status === 'Inactive').length

  const productStats: DashboardStat[] = [
    {
      id: 'total-items',
      title: 'Total Items',
      value: products.length.toString(),
      icon: 'package',
      description: 'All products and services',
      trend: 'neutral',
    },
    {
      id: 'total-products',
      title: 'Products',
      value: totalProducts.toString(),
      icon: 'box',
      description: 'Registered products',
      trend: 'up',
    },
    {
      id: 'total-services',
      title: 'Services',
      value: totalServices.toString(),
      icon: 'briefcase',
      description: 'Registered services',
      trend: 'up',
    },
    {
      id: 'active-items',
      title: 'Active Items',
      value: activeItems.toString(),
      icon: 'check-circle',
      description: `${inactiveItems} inactive items`,
      trend: 'neutral',
    },
  ]

  // Apply type and status filters
  const filteredProducts = products.filter(product => {
    const matchesType =
      typeFilter === 'All' || product.type === typeFilter

    const matchesStatus =
      statusFilter === 'All' || product.status === statusFilter

    return matchesType && matchesStatus
  })

  // Apply search for CSV export
  const exportProducts = filteredProducts.filter(product => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) return true

    return [
      product.id,
      product.name,
      product.sku,
      product.type,
      product.category,
      product.price,
      product.status,
      product.createdAt,
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  })

  const handleAddProduct = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleEditProduct = (product: Product) => {
    setViewingProduct(null)
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleDeleteProduct = (product: Product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    )

    if (!confirmed) return

    setProducts(previous =>
      previous.filter(item => item.id !== product.id)
    )

    alert('Product or service deleted successfully!')
  }

  const handleSubmit = (values: FormValues) => {
    if (editingProduct) {
      setProducts(previous =>
        previous.map(product =>
          product.id === editingProduct.id
            ? {
                ...product,
                name: values.name,
                sku: values.sku,
                type: values.type as Product['type'],
                category: values.category,
                description: values.description || '',
                price: Number(values.price),
                status: values.status as Product['status'],
              }
            : product
        )
      )

      alert('Product or service updated successfully!')
    } else {
      const newProduct: Product = {
        id: `PRD-${String(Date.now()).slice(-6)}`,
        name: values.name,
        sku: values.sku,
        type: values.type as Product['type'],
        category: values.category,
        description: values.description || '',
        price: Number(values.price),
        status: values.status as Product['status'],
        createdAt: new Date().toISOString().split('T')[0],
      }

      setProducts(previous => [newProduct, ...previous])

      alert('Product or service created successfully!')
    }

    setShowForm(false)
    setEditingProduct(null)
  }

  const handleExportProducts = () => {
    exportToCsv({
      data: exportProducts,
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'sku', label: 'SKU / Service Code' },
        { key: 'type', label: 'Type' },
        { key: 'category', label: 'Category' },
        { key: 'description', label: 'Description' },
        { key: 'price', label: 'Price' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created Date' },
      ],
      fileName: 'servicehub-products-services',
    })
  }

  const productActions: TableAction<Product>[] = [
    {
      label: 'View',
      onClick: product => setViewingProduct(product),
    },
    {
      label: 'Edit',
      onClick: handleEditProduct,
    },
    {
      label: 'Delete',
      variant: 'danger',
      onClick: handleDeleteProduct,
    },
  ]

  const activeFormConfig = editingProduct
    ? {
        ...productFormConfig,
        title: 'Edit Product or Service',
        description: 'Update the product or service information.',
        submitLabel: 'Update',
      }
    : productFormConfig

  const initialFormValues: FormValues = editingProduct
    ? {
        name: editingProduct.name,
        sku: editingProduct.sku,
        type: editingProduct.type,
        category: editingProduct.category,
        description: editingProduct.description,
        price: editingProduct.price,
        status: editingProduct.status,
      }
    : {
        type: 'Product',
        status: 'Active',
      }

  // Product details view
  if (viewingProduct) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => setViewingProduct(null)}
        >
          <ArrowLeft size={16} />
          Back to Products & Services
        </Button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">
              Item Details
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              View complete product or service information.
            </p>
          </div>

          <Button onClick={() => handleEditProduct(viewingProduct)}>
            <Pencil size={16} />
            Edit Item
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary">
              {viewingProduct.name}
            </h3>
            <p className="text-sm text-text-secondary">
              {viewingProduct.id}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              { label: 'Name', value: viewingProduct.name },
              { label: 'SKU / Service Code', value: viewingProduct.sku },
              { label: 'Type', value: viewingProduct.type },
              { label: 'Category', value: viewingProduct.category },
              { label: 'Description', value: viewingProduct.description },
              {
                label: 'Price',
                value: `₹${viewingProduct.price.toLocaleString('en-IN')}`,
              },
              { label: 'Status', value: viewingProduct.status },
              { label: 'Created Date', value: viewingProduct.createdAt },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-text-secondary">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-medium text-text-primary">
                  {item.value || 'Not provided'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Add / Edit form
  if (showForm) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowForm(false)
            setEditingProduct(null)
          }}
        >
          <ArrowLeft size={16} />
          Back to Products & Services
        </Button>

        <DynamicForm
          key={editingProduct?.id ?? 'new-product'}
          config={activeFormConfig}
          initialValues={initialFormValues}
          onSubmit={handleSubmit}
        />
      </div>
    )
  }

  // Main Products & Services page
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">
            Products & Services
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your business products and services.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportProducts}
          >
            <Download size={18} />
            Export CSV
          </Button>

          <Button onClick={handleAddProduct}>
            <Plus size={18} />
            Add Item
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {productStats.map(stat => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            All Products & Services
          </h3>
          <p className="text-sm text-text-secondary">
            Search, filter, sort and manage your items.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium text-text-secondary">
              Type:
            </span>

            {(['All', 'Product', 'Service'] as ProductTypeFilter[]).map(type => (
              <Button
                key={type}
                type="button"
                size="sm"
                variant={typeFilter === type ? 'primary' : 'outline'}
                onClick={() => setTypeFilter(type)}
              >
                {type === 'All' ? 'All Types' : type}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium text-text-secondary">
              Status:
            </span>

            {(['All', 'Active', 'Inactive'] as ProductStatusFilter[]).map(status => (
              <Button
                key={status}
                type="button"
                size="sm"
                variant={statusFilter === status ? 'primary' : 'outline'}
                onClick={() => setStatusFilter(status)}
              >
                {status === 'All' ? 'All Statuses' : status}
              </Button>
            ))}

            {(searchTerm || typeFilter !== 'All' || statusFilter !== 'All') && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setTypeFilter('All')
                  setStatusFilter('All')
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>

        <DataTable
          columns={productColumns}
          data={filteredProducts}
          rowKey="id"
          searchable
          searchPlaceholder="Search by name, SKU, category or type..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          selectable
          pageSize={5}
          pageSizeOptions={[5, 10, 25, 50]}
          actions={productActions}
          emptyMessage="No products or services found."
          onSelectionChange={selectedProducts =>
            console.log('Selected items:', selectedProducts)
          }
        />
      </div>
    </div>
  )
}
