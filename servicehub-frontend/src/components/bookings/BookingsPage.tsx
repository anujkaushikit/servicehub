
import { useState } from 'react'
import {
  Plus,
  ArrowLeft,
  Pencil,
  Download,
} from 'lucide-react'

import { exportToCsv } from '../../utils/exportToCsv'
import DataTable from '../data-table/DataTable'
import DynamicForm from '../forms/DynamicForm'
import StatCard from '../dashboard/StatCard'
import Button from '../ui/Button'

import { bookingsData } from '../../config/bookings.config'
import { customersData } from '../../config/customers.config'
import { productsData } from '../../config/products.config'
import { bookingColumns } from '../../config/booking-table.config'
import { bookingFormConfig } from '../../config/booking-form.config'

import type { Booking, BookingStatusFilter,} from '../../types/booking.types'
import type { FormValues } from '../../types/form.types'
import type { DashboardStat } from '../../types/dashboard.types'
import type { TableAction } from '../../types/table.types'

export default function BookingsPage() {
console.log('BookingsPage is rendering')
  const [bookings, setBookings] = useState<Booking[]>(bookingsData)

  const [showForm, setShowForm] = useState(false)
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null)
  const [viewingBooking, setViewingBooking] = useState<Booking | null>(null)

  const [statusFilter, setStatusFilter] =
    useState<BookingStatusFilter>('All')

  const [searchTerm, setSearchTerm] = useState('')

  const pendingBookings = bookings.filter(
    booking => booking.status === 'Pending'
  ).length

  const confirmedBookings = bookings.filter(
    booking => booking.status === 'Confirmed'
  ).length

  const completedBookings = bookings.filter(
    booking => booking.status === 'Completed'
  ).length

  const bookingStats: DashboardStat[] = [
    {
      id: 'total-bookings',
      title: 'Total Bookings',
      value: bookings.length.toString(),
      icon: 'calendar-days',
      description: 'All bookings',
      trend: 'neutral',
    },
    {
      id: 'pending-bookings',
      title: 'Pending Bookings',
      value: pendingBookings.toString(),
      icon: 'clock',
      description: 'Awaiting confirmation',
      trend: 'neutral',
    },
    {
      id: 'confirmed-bookings',
      title: 'Confirmed Bookings',
      value: confirmedBookings.toString(),
      icon: 'calendar-check',
      description: 'Confirmed appointments',
      trend: 'up',
    },
    {
      id: 'completed-bookings',
      title: 'Completed Bookings',
      value: completedBookings.toString(),
      icon: 'check-circle',
      description: 'Successfully completed',
      trend: 'up',
    },
  ]

  const filteredBookings = bookings.filter(booking => {
    if (statusFilter === 'All') return true

    return booking.status === statusFilter
  })

  const exportBookings = filteredBookings.filter(booking => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) return true

    return [
      booking.id,
      booking.customerName,
      booking.itemName,
      booking.itemType,
      booking.bookingDate,
      booking.bookingTime,
      booking.assignedTo,
      booking.amount,
      booking.status,
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  })

  const handleAddBooking = () => {
    setEditingBooking(null)
    setShowForm(true)
  }

  const handleEditBooking = (booking: Booking) => {
    setViewingBooking(null)
    setEditingBooking(booking)
    setShowForm(true)
  }

  const handleDeleteBooking = (booking: Booking) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete booking ${booking.id}?`
    )

    if (!confirmed) return

    setBookings(previous =>
      previous.filter(item => item.id !== booking.id)
    )

    alert('Booking deleted successfully!')
  }

  const handleExportBookings = () => {
    exportToCsv({
      data: exportBookings,
      columns: [
        { key: 'id', label: 'Booking ID' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'itemName', label: 'Product / Service' },
        { key: 'itemType', label: 'Type' },
        { key: 'bookingDate', label: 'Booking Date' },
        { key: 'bookingTime', label: 'Booking Time' },
        { key: 'assignedTo', label: 'Assigned To' },
        { key: 'amount', label: 'Amount' },
        { key: 'status', label: 'Status' },
        { key: 'notes', label: 'Notes' },
        { key: 'createdAt', label: 'Created Date' },
      ],
      fileName: 'servicehub-bookings',
    })
  }

  const handleSubmit = (values: FormValues) => {
    const selectedCustomer = customersData.find(
      customer => customer.id === values.customerId
    )

    const selectedProduct = productsData.find(
      product => product.id === values.itemId
    )

    if (!selectedCustomer || !selectedProduct) {
      alert('Please select a valid customer and product/service.')
      return
    }

    const amount = Number(values.amount)

    if (!Number.isFinite(amount) || amount < 0) {
      alert('Please enter a valid booking amount.')
      return
    }

    if (editingBooking) {
      const updatedBooking: Booking = {
        ...editingBooking,
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        itemId: selectedProduct.id,
        itemName: selectedProduct.name,
        itemType: selectedProduct.type,
        bookingDate: values.bookingDate,
        bookingTime: values.bookingTime,
        assignedTo: values.assignedTo,
        amount,
        status: (values.status || 'Pending') as Booking['status'],
        notes: values.notes || '',
      }

      setBookings(previous =>
        previous.map(booking =>
          booking.id === editingBooking.id
            ? updatedBooking
            : booking
        )
      )

      alert('Booking updated successfully!')
    } else {
      const newBooking: Booking = {
        id: `BKG-${String(Date.now()).slice(-6)}`,
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        itemId: selectedProduct.id,
        itemName: selectedProduct.name,
        itemType: selectedProduct.type,
        bookingDate: values.bookingDate,
        bookingTime: values.bookingTime,
        assignedTo: values.assignedTo,
        amount,
        status: (values.status || 'Pending') as Booking['status'],
        notes: values.notes || '',
        createdAt: new Date().toISOString().split('T')[0],
      }

      setBookings(previous => [newBooking, ...previous])

      alert('Booking created successfully!')
    }

    setShowForm(false)
    setEditingBooking(null)
  }

  const bookingActions: TableAction<Booking>[] = [
    {
      label: 'View',
      onClick: booking => setViewingBooking(booking),
    },
    {
      label: 'Edit',
      onClick: handleEditBooking,
    },
    {
      label: 'Delete',
      variant: 'danger',
      onClick: handleDeleteBooking,
    },
  ]

  const activeFormConfig = editingBooking
    ? {
        ...bookingFormConfig,
        title: 'Edit Booking',
        description: 'Update the booking information.',
        submitLabel: 'Update Booking',
      }
    : bookingFormConfig

  const initialFormValues: FormValues = editingBooking
    ? {
        customerId: editingBooking.customerId,
        itemId: editingBooking.itemId,
        bookingDate: editingBooking.bookingDate,
        bookingTime: editingBooking.bookingTime,
        assignedTo: editingBooking.assignedTo,
        amount: editingBooking.amount.toString(),
        status: editingBooking.status,
        notes: editingBooking.notes,
      }
    : {
        status: 'Pending',
      }

  if (viewingBooking) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => setViewingBooking(null)}
        >
          <ArrowLeft size={16} />
          Back to Bookings
        </Button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">
              Booking Details
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              View complete booking information.
            </p>
          </div>

          <Button onClick={() => handleEditBooking(viewingBooking)}>
            <Pencil size={16} />
            Edit Booking
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary">
              {viewingBooking.customerName}
            </h3>
            <p className="text-sm text-text-secondary">
              {viewingBooking.id}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              { label: 'Customer', value: viewingBooking.customerName },
              { label: 'Customer ID', value: viewingBooking.customerId },
              { label: 'Product / Service', value: viewingBooking.itemName },
              { label: 'Item Type', value: viewingBooking.itemType },
              { label: 'Booking Date', value: viewingBooking.bookingDate },
              { label: 'Booking Time', value: viewingBooking.bookingTime },
              { label: 'Assigned To', value: viewingBooking.assignedTo },
              {
                label: 'Booking Amount',
                value: `₹${viewingBooking.amount.toLocaleString('en-IN')}`,
              },
              { label: 'Booking Status', value: viewingBooking.status },
              { label: 'Created Date', value: viewingBooking.createdAt },
              { label: 'Notes', value: viewingBooking.notes },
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

  if (showForm) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowForm(false)
            setEditingBooking(null)
          }}
        >
          <ArrowLeft size={16} />
          Back to Bookings
        </Button>

        <DynamicForm
          key={editingBooking?.id ?? 'new-booking'}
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
          <h2 className="text-2xl font-bold text-text-primary">
            Bookings
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage appointments, reservations and bookings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportBookings}
          >
            <Download size={18} />
            Export CSV
          </Button>

          <Button onClick={handleAddBooking}>
            <Plus size={18} />
            Add Booking
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {bookingStats.map(stat => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            All Bookings
          </h3>
          <p className="text-sm text-text-secondary">
            Search, sort and manage booking records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              'All',
              'Pending',
              'Confirmed',
              'Completed',
              'Cancelled',
            ] as BookingStatusFilter[]
          ).map(status => (
            <Button
              key={status}
              type="button"
              size="sm"
              variant={statusFilter === status ? 'primary' : 'outline'}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'All' ? 'All Bookings' : status}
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
          columns={bookingColumns}
          data={filteredBookings}
          rowKey="id"
          searchable
          searchPlaceholder="Search by booking ID, customer, item or team member..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          selectable
          pageSize={5}
          pageSizeOptions={[5, 10, 25, 50]}
          actions={bookingActions}
          emptyMessage="No bookings found."
          onSelectionChange={selectedBookings =>
            console.log('Selected bookings:', selectedBookings)
          }
        />
      </div>
    </div>
  )
}
