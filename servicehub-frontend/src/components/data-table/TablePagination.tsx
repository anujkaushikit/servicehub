
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface TablePaginationProps {
  currentPage: number
  totalPages: number
  totalRecords: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  pageSizeOptions?: number[]
}

export default function TablePagination({
  currentPage,
  totalPages,
  totalRecords,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
}: TablePaginationProps) {
  const startRecord =
    totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1

  const endRecord = Math.min(currentPage * pageSize, totalRecords)

  return (
    <div className="flex flex-col gap-4 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

      <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
        <span>
          Showing <strong className="text-text-primary">{startRecord}-{endRecord}</strong> of{' '}
          <strong className="text-text-primary">{totalRecords}</strong>
        </span>

        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="h-9 rounded-lg border border-border bg-surface px-2 text-sm text-text-primary outline-none focus:border-primary"
          aria-label="Records per page"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="min-w-24 text-center text-sm text-text-secondary">
          Page <strong className="text-text-primary">{currentPage}</strong> of{' '}
          <strong className="text-text-primary">{totalPages}</strong>
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
