
import {
  Users,
  UserPlus,
  PackagePlus,
  CalendarPlus,
  ChartNoAxesCombined,
  ClipboardPlus,
  FolderPlus,
  Package,
  ClipboardList,
  FolderKanban,
  ArrowUpRight,
} from 'lucide-react'

import Card from '../ui/Card'
import type { QuickAction } from '../../types/dashboard.types'

interface QuickActionsProps {
  actions: QuickAction[]
  onActionClick?: (actionId: string) => void
}

const iconMap = {
  users: Users,
  'user-plus': UserPlus,
  'package-plus': PackagePlus,
  'calendar-plus': CalendarPlus,
  'chart-no-axes-combined': ChartNoAxesCombined,
  'clipboard-plus': ClipboardPlus,
  'folder-plus': FolderPlus,
  package: Package,
  'clipboard-list': ClipboardList,
  'folder-kanban': FolderKanban,
}

export default function QuickActions({
  actions,
  onActionClick,
}: QuickActionsProps) {
  return (
    <Card padding="lg">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-text-primary">
          Quick Actions
        </h3>

        <p className="mt-1 text-sm text-text-secondary">
          Quickly access your common activities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon =
            iconMap[action.icon as keyof typeof iconMap] ?? ArrowUpRight

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onActionClick?.(action.id)}
              className="group flex items-center gap-3 rounded-xl border border-border p-4 text-left transition hover:border-primary hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                <Icon size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-text-primary">
                  {action.label}
                </p>

                <p className="mt-1 text-xs text-text-secondary">
                  {action.description}
                </p>
              </div>

              <ArrowUpRight
                size={17}
                className="shrink-0 text-text-secondary transition group-hover:text-primary"
              />
            </button>
          )
        })}
      </div>
    </Card>
  )
}
