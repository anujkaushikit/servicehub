
import { Eye, Pencil, Trash2, MoreVertical } from 'lucide-react'
import type { TableAction } from '../../types/table.types'

interface TableActionsProps<T> {
  row: T
  actions: TableAction<T>[]
}

export default function TableActions<T>({
  row,
  actions,
}: TableActionsProps<T>) {
  const getIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'view':
        return Eye
      case 'edit':
        return Pencil
      case 'delete':
        return Trash2
      default:
        return MoreVertical
    }
  }

  if (!actions.length) return null

  return (
    <div className="flex items-center justify-end gap-1">
      {actions.map((action, index) => {
        const Icon = getIcon(action.label)

        return (
          <button
            key={`${action.label}-${index}`}
            type="button"
            onClick={() => action.onClick(row)}
            title={action.label}
            aria-label={action.label}
            className={`rounded-lg p-2 transition-colors ${
              action.variant === 'danger'
                ? 'text-danger hover:bg-danger/10'
                : 'text-text-secondary hover:bg-background hover:text-primary'
            }`}
          >
            <Icon size={17} />
          </button>
        )
      })}
    </div>
  )
}
