
export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled'

export type BookingStatusFilter = 'All' | BookingStatus

export interface Booking {
  id: string
  customerId: string
  customerName: string
  itemId: string
  itemName: string
  itemType: 'Product' | 'Service'
  bookingDate: string
  bookingTime: string
  assignedTo: string
  amount: number
  status: BookingStatus
  notes: string
  createdAt: string
}
