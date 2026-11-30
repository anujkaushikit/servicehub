
import { useState } from 'react'
import { Plus, ArrowLeft, Pencil, Eye, Trash2, Download } from 'lucide-react' 
import { exportToCsv } from '../../utils/exportToCsv'

import DataTable from '../data-table/DataTable'
import DynamicForm from '../forms/DynamicForm'
import StatCard from '../dashboard/StatCard'
import Button from '../ui/Button'
import { customersData } from '../../config/customers.config'

import type { Customer, CustomerStatusFilter,} from '../../types/customer.types'
import { customerColumns } from '../../config/customer-table.config'
import { customerFormConfig } from '../../config/customer-form.config'
 
import type { FormValues } from '../../types/form.types'
import type { DashboardStat } from '../../types/dashboard.types'
import type { TableAction } from '../../types/table.types'

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(customersData)
  const [showForm, setShowForm] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null)

  const activeCustomers = customers.filter(c => c.status === 'Active').length
  const inactiveCustomers = customers.filter(c => c.status === 'Inactive').length
  const leads = customers.filter(c => c.status === 'Lead').length
  
  const [statusFilter, setStatusFilter] =  useState<CustomerStatusFilter>('All')

  const filteredCustomers = customers.filter(customer => {
    if (statusFilter === 'All') return true

    return customer.status === statusFilter
  }) 
  const [searchTerm, setSearchTerm] = useState('')
  const customerStats: DashboardStat[] = [
    {
      id: 'total-customers',
      title: 'Total Customers',
      value: customers.length.toString(),
      icon: 'users',
      description: 'All registered customers',
      trend: 'neutral',
    },
    {
      id: 'active-customers',
      title: 'Active Customers',
      value: activeCustomers.toString(),
      icon: 'users',
      description: 'Currently active',
      trend: 'up',
    },
    {
      id: 'inactive-customers',
      title: 'Inactive Customers',
      value: inactiveCustomers.toString(),
      icon: 'users',
      description: 'Currently inactive',
      trend: 'neutral',
    },
    {
      id: 'new-leads',
      title: 'New Leads',
      value: leads.toString(),
      icon: 'user-plus',
      description: 'Potential customers',
      trend: 'up',
    },
  ]

  const handleAddCustomer = () => {
    setEditingCustomer(null)
    setShowForm(true)
  }
  const handleExportCustomers = () => {
    exportToCsv({
      //data: filteredCustomers,
      data: exportCustomers,
      columns: [
        { key: 'id', label: 'Customer ID' },
        { key: 'name', label: 'Customer Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created Date' },
      ],
      fileName: 'servicehub-customers',
    })
  }
  const exportCustomers = filteredCustomers.filter(customer => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) return true

    return [
      customer.id,
      customer.name,
      customer.email,
      customer.phone,
      customer.company,
      customer.status,
      customer.createdAt,
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  })
  const handleEditCustomer = (customer: Customer) => {
    setViewingCustomer(null)
    setEditingCustomer(customer)
    setShowForm(true)
  }

  const handleDeleteCustomer = (customer: Customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.name}?`
    )

    if (!confirmed) return

    setCustomers(previous =>
      previous.filter(item => item.id !== customer.id)
    )

    alert('Customer deleted successfully!')
  }

  const handleSubmit = (values: FormValues) => {
    if (editingCustomer) {
      setCustomers(previous =>
        previous.map(customer =>
          customer.id === editingCustomer.id
            ? {
                ...customer,
                name: values.name,
                email: values.email,
                phone: values.phone,
                company: values.company || 'Individual',
                status: (values.status || 'Lead') as Customer['status'],
              }
            : customer
        )
      )

      alert('Customer updated successfully!')
    } else {
      const newCustomer: Customer = {
        id: `CUS-${String(Date.now()).slice(-6)}`,
        name: values.name,
        email: values.email,
        phone: values.phone,
        company: values.company || 'Individual',
        status: (values.status || 'Lead') as Customer['status'],
        createdAt: new Date().toISOString().split('T')[0],
      }

      setCustomers(previous => [newCustomer, ...previous])
      alert('Customer created successfully!')
    }

    setShowForm(false)
    setEditingCustomer(null)
  }

  const customerActions: TableAction<Customer>[] = [
    {
      label: 'View',
      onClick: customer => setViewingCustomer(customer),
    },
    {
      label: 'Edit',
      onClick: handleEditCustomer,
    },
    {
      label: 'Delete',
      variant: 'danger',
      onClick: handleDeleteCustomer,
    },
  ]

  const activeFormConfig = editingCustomer
    ? {
        ...customerFormConfig,
        title: 'Edit Customer',
        description: 'Update the customer information.',
        submitLabel: 'Update Customer',
      }
    : customerFormConfig

  const initialFormValues: FormValues = editingCustomer
    ? {
        name: editingCustomer.name,
        email: editingCustomer.email,
        phone: editingCustomer.phone,
        company: editingCustomer.company,
        status: editingCustomer.status,
      }
    : {}

  if (viewingCustomer) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => setViewingCustomer(null)}
        >
          <ArrowLeft size={16} />
          Back to Customers
        </Button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">
              Customer Details
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              View complete customer information.
            </p>
          </div>

          <Button onClick={() => handleEditCustomer(viewingCustomer)}>
            <Pencil size={16} />
            Edit Customer
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              {viewingCustomer.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text-primary">
                {viewingCustomer.name}
              </h3>
              <p className="text-sm text-text-secondary">
                {viewingCustomer.id}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              { label: 'Email Address', value: viewingCustomer.email },
              { label: 'Phone Number', value: viewingCustomer.phone },
              { label: 'Company', value: viewingCustomer.company },
              { label: 'Customer Status', value: viewingCustomer.status },
              { label: 'Created Date', value: viewingCustomer.createdAt },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-text-secondary">{item.label}</p>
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

  if (showForm) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowForm(false)
            setEditingCustomer(null)
          }}
        >
          <ArrowLeft size={16} />
          Back to Customers
        </Button>

        <DynamicForm
          key={editingCustomer?.id ?? 'new-customer'}
          config={activeFormConfig}
          initialValues={initialFormValues}
          onSubmit={handleSubmit}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Customers</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your customers and business relationships.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportCustomers}
          >
            <Download size={18} />
            Export CSV
          </Button>

          <Button onClick={handleAddCustomer}>
            <Plus size={18} />
            Add Customer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {customerStats.map(stat => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            All Customers
          </h3>
          <p className="text-sm text-text-secondary">
            Search, sort, select and manage customer records.
          </p>
        </div> 
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Active', 'Inactive', 'Lead'] as CustomerStatusFilter[]).map(status => (
            <Button
              key={status}
              type="button"
              size="sm"
              variant={statusFilter === status ? 'primary' : 'outline'}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'All' ? 'All Customers' : status}
            </Button>
          ))}

          {(searchTerm || statusFilter !== 'All') && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setStatusFilter('All')
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
        <DataTable
          columns={customerColumns}
          data={filteredCustomers}
          rowKey="id"
          searchable
          searchPlaceholder="Search by name, email, phone or company..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          selectable
          pageSize={5}
          pageSizeOptions={[5, 10, 25, 50]}
          actions={customerActions}
          emptyMessage="No customers found."
          onSelectionChange={selectedCustomers =>
            console.log('Selected customers:', selectedCustomers)
          }
        />
      </div>
    </div>
  )
}
