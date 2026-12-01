
import type { TableColumn } from '../types/table.types'
import type { Booking } from '../types/booking.types'
import Badge from '../components/ui/Badge'

export const bookingColumns: TableColumn<Booking>[] = [
  {
    key: 'id',
    title: 'Booking ID',
    sortable: true,
  },
  {
    key: 'customerName',
    title: 'Customer',
    sortable: true,
  },
  {
    key: 'itemName',
    title: 'Product / Service',
    sortable: true,
  },
  {
    key: 'itemType',
    title: 'Type',
    render: (row) => (
      <Badge variant={row.itemType === 'Product' ? 'info' : 'success'}>
        {row.itemType}
      </Badge>
    ),
  },
  {
    key: 'bookingDate',
    title: 'Booking Date',
    sortable: true,
  },
  {
    key: 'bookingTime',
    title: 'Time',
    sortable: true,
  },
  {
    key: 'assignedTo',
    title: 'Assigned To',
    sortable: true,
  },
  {
    key: 'amount',
    title: 'Amount',
    sortable: true,
    render: (row) =>
      `₹${row.amount.toLocaleString('en-IN')}`,
  },
  {
    key: 'status',
    title: 'Status',
    render: (row) => {
      const variants = {
        Pending: 'warning',
        Confirmed: 'info',
        Completed: 'success',
        Cancelled: 'danger',
      } as const

      return (
        <Badge variant={variants[row.status]}>
          {row.status}
        </Badge>
      )
    },
  },
]
