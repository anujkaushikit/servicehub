
import { Search, X } from 'lucide-react'

interface TableSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function TableSearch({
  value,
  onChange,
  placeholder = 'Search records...',
}: TableSearchProps) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        size={18}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
      />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-border bg-surface pl-10 pr-10 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/10"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
