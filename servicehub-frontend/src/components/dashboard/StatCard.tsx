
import {
  Users,
  Package,
  CalendarCheck,
  CalendarDays,
  IndianRupee,
  Building2,
  ClipboardList,
  FolderKanban,
  UserPlus,
  PackagePlus,
  CalendarPlus,
  ChartNoAxesCombined,
  ClipboardPlus,
  FolderPlus,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  CheckCircle2,
} from 'lucide-react'

import Card from '../ui/Card'
import type { DashboardStat } from '../../types/dashboard.types'

interface StatCardProps {
  stat: DashboardStat
}

const iconMap = {
  users: Users,
  package: Package,
  'calendar-check': CalendarCheck,
  'calendar-days': CalendarDays,
  clock: Clock,
  'check-circle': CheckCircle2,
  'indian-rupee': IndianRupee,
  'building-2': Building2,
  'clipboard-list': ClipboardList,
  'folder-kanban': FolderKanban,
  'user-plus': UserPlus,
  'package-plus': PackagePlus,
  'calendar-plus': CalendarPlus,
  'chart-no-axes-combined': ChartNoAxesCombined,
  'clipboard-plus': ClipboardPlus,
  'folder-plus': FolderPlus,
}

export default function StatCard({ stat }: StatCardProps) {
  const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Minus

  const TrendIcon =
    stat.trend === 'up'
      ? TrendingUp
      : stat.trend === 'down'
        ? TrendingDown
        : Minus

  const trendColor =
    stat.trend === 'up'
      ? 'text-success'
      : stat.trend === 'down'
        ? 'text-danger'
        : 'text-text-secondary'

  return (
    <Card padding="md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-secondary">
            {stat.title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-text-primary">
            {stat.value}
          </h3>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={22} />
        </div>
      </div>

      {(stat.change || stat.description) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {stat.change && (
            <span className={`flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
              <TrendIcon size={14} />
              {stat.change}
            </span>
          )}

          {stat.description && (
            <span className="text-xs text-text-secondary">
              {stat.description}
            </span>
          )}
        </div>
      )}
    </Card>
  )
}
