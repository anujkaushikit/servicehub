
export type ProductStatus = 'Active' | 'Inactive'

export type ProductType = 'Product' | 'Service'

export type ProductStatusFilter = 'All' | ProductStatus

export type ProductTypeFilter = 'All' | ProductType

export interface Product {
  id: string
  name: string
  sku: string
  type: ProductType
  category: string
  description: string
  price: number
  status: ProductStatus
  createdAt: string
}
