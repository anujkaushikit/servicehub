
import {
  Users,
  Package,
  CalendarCheck,
  IndianRupee,
  Building2,
  ClipboardList,
  FolderKanban,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react'

import Card from '../ui/Card'
import type { OverviewMetric } from '../../types/overview.types'

interface OverviewMetricCardProps {
  metric: OverviewMetric
}

const iconMap = {
  users: Users,
  package: Package,
  'calendar-check': CalendarCheck,
  'indian-rupee': IndianRupee,
  'building-2': Building2,
  'clipboard-list': ClipboardList,
  'folder-kanban': FolderKanban,
}

export default function OverviewMetricCard({
  metric,
}: OverviewMetricCardProps) {
  const Icon = iconMap[metric.icon as keyof typeof iconMap] ?? Minus

  const TrendIcon =
    metric.trend === 'up'
      ? TrendingUp
      : metric.trend === 'down'
        ? TrendingDown
        : Minus

  const trendColor =
    metric.trend === 'up'
      ? 'text-success'
      : metric.trend === 'down'
        ? 'text-danger'
        : 'text-text-secondary'

  return (
    <Card padding="md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-secondary">
            {metric.title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-text-primary">
            {metric.value}
          </h3>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className={`flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
          <TrendIcon size={14} />
          {metric.change}
        </span>

        <span className="text-xs text-text-secondary">
          {metric.description}
        </span>
      </div>
    </Card>
  )
}
