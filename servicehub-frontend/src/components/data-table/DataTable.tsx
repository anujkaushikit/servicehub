
import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { DataTableProps } from '../../types/table.types'
import TableSearch from './TableSearch'
import TablePagination from './TablePagination'
import TableActions from './TableActions'

//export default function DataTable<T extends Record<string, unknown>>({
export default function DataTable<T extends object>({
  columns,
  data,
  rowKey,
  searchValue,
  onSearchChange,
  searchable = true,
  searchPlaceholder = 'Search records...',
  selectable = false,
  pageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
  actions,
  emptyMessage = 'No records found.',
  onSelectionChange,
}: DataTableProps<T>) {
  const [internalSearch, setInternalSearch] = useState('')
  const search = searchValue ?? internalSearch
  const [currentPage, setCurrentPage] = useState(1)
  const [currentPageSize, setCurrentPageSize] = useState(pageSize)
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return data

    return data.filter((row) =>
      columns.some((column) => {
        const value = (row as Record<string, unknown>)[String(column.key)]
        return String(value ?? '').toLowerCase().includes(query)
      }),
    )
  }, [data, columns, search])

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData

    return [...filteredData].sort((a, b) => {
    const aValue = (a as Record<string, unknown>)[sortKey]
    const bValue = (b as Record<string, unknown>)[sortKey]

      let result = 0

      if (aValue == null && bValue == null) result = 0
      else if (aValue == null) result = -1
      else if (bValue == null) result = 1
      else if (
        typeof aValue === 'number' &&
        typeof bValue === 'number'
      ) {
        result = aValue - bValue
      } else {
        result = String(aValue).localeCompare(String(bValue), undefined, {
          numeric: true,
          sensitivity: 'base',
        })
      }

      return sortDirection === 'asc' ? result : -result
    })
  }, [filteredData, sortKey, sortDirection])

  const totalRecords = sortedData.length
  const totalPages = Math.max(1, Math.ceil(totalRecords / currentPageSize))
  const safeCurrentPage = Math.min(currentPage, totalPages)

  const paginatedData = useMemo(() => {
    const start = (safeCurrentPage - 1) * currentPageSize
    return sortedData.slice(start, start + currentPageSize)
  }, [sortedData, safeCurrentPage, currentPageSize])

  


const handleSearch = (value: string) => {
  setInternalSearch(value)
  onSearchChange?.(value)
}

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((previous) => previous === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
    setCurrentPage(1)
  }

  const handleRowSelection = (row: T, checked: boolean) => {
    const key = String(row[rowKey])

    setSelectedKeys((previous) => {
      const next = new Set(previous)

      if (checked) next.add(key)
      else next.delete(key)

      onSelectionChange?.(
        data.filter((item) => next.has(String(item[rowKey]))),
      )

      return next
    })
  }

  const allVisibleSelected =
    paginatedData.length > 0 &&
    paginatedData.every((row) => selectedKeys.has(String(row[rowKey])))

  const handleSelectAll = (checked: boolean) => {
    const next = new Set(selectedKeys)

    paginatedData.forEach((row) => {
      const key = String(row[rowKey])
      if (checked) next.add(key)
      else next.delete(key)
    })

    setSelectedKeys(next)

    onSelectionChange?.(
      data.filter((row) => next.has(String(row[rowKey]))),
    )
  }

  const getSortIcon = (key: string) => {
    if (sortKey !== key) return <ArrowUpDown size={14} />
    return sortDirection === 'asc'
      ? <ArrowUp size={14} />
      : <ArrowDown size={14} />
  }

  return (
    <div className="w-full space-y-4">
      {searchable && (
        <div className="flex items-center justify-between">
          <TableSearch
            value={search}
            onChange={handleSearch}
            placeholder={searchPlaceholder}
          />
          <span className="text-sm text-text-secondary">
            {totalRecords} records
          </span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-border bg-background">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={(event) => handleSelectAll(event.target.checked)}
                    aria-label="Select all visible rows"
                    className="h-4 w-4 rounded"
                  />
                </th>
              )}

              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="whitespace-nowrap px-4 py-3 font-semibold text-text-primary"
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(String(column.key))}
                      className="inline-flex items-center gap-2 hover:text-primary"
                    >
                      {column.title}
                      {getSortIcon(String(column.key))}
                    </button>
                  ) : (
                    column.title
                  )}
                </th>
              ))}

              {actions && actions.length > 0 && (
                <th className="px-4 py-3 text-right font-semibold text-text-primary">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {paginatedData.length > 0 ? (
              paginatedData.map((row) => (
                <tr
                  key={String(row[rowKey])}
                  className="transition-colors hover:bg-background"
                >
                  {selectable && (
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedKeys.has(String(row[rowKey]))}
                        onChange={(event) =>
                          handleRowSelection(row, event.target.checked)
                        }
                        aria-label={`Select row ${String(row[rowKey])}`}
                        className="h-4 w-4 rounded"
                      />
                    </td>
                  )}

                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      className="whitespace-nowrap px-4 py-3 text-text-secondary"
                    >
                      {column.render
                        ? column.render(row)
                       : String(
                            (row as Record<string, unknown>)[String(column.key)] ?? '—'
                        )}
                    </td>
                  ))}

                  {actions && actions.length > 0 && (
                    <td className="px-4 py-3 text-right">
                      <TableActions row={row} actions={actions} />
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={
                    columns.length +
                    (selectable ? 1 : 0) +
                    (actions?.length ? 1 : 0)
                  }
                  className="px-4 py-12 text-center text-text-secondary"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TablePagination
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        totalRecords={totalRecords}
        pageSize={currentPageSize}
        pageSizeOptions={pageSizeOptions}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setCurrentPageSize(size)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}
