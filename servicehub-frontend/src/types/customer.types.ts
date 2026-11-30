
export type CustomerStatus = 'Active' | 'Inactive' | 'Lead'

export type CustomerStatusFilter = 'All' | CustomerStatus

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: CustomerStatus
  createdAt: string
}
