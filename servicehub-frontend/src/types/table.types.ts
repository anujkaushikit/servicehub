
import type { ReactNode } from 'react'

export interface TableColumn<T> {
  key: keyof T | string
  title: string
  sortable?: boolean
  render?: (row: T) => ReactNode
}

export interface TableAction<T> {
  label: string
  onClick: (row: T) => void
  variant?: 'default' | 'danger'
}

export interface DataTableProps<T> {
  columns: TableColumn<T>[]
  data: T[]
  rowKey: keyof T
  searchable?: boolean
  searchPlaceholder?: string
  selectable?: boolean
  searchValue?: string
  pageSize?: number
  pageSizeOptions?: number[]
  actions?: TableAction<T>[]
  emptyMessage?: string
  onSearchChange?: (value: string) => void
  onSelectionChange?: (selectedRows: T[]) => void
}