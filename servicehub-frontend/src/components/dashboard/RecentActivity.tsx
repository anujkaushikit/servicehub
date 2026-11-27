
import {
  CheckCircle2,
  Clock3,
  AlertCircle,
  Activity,
} from 'lucide-react'

import Card from '../ui/Card'
import type { ActivityItem } from '../../types/dashboard.types'

interface RecentActivityProps {
  activities: ActivityItem[]
}

export default function RecentActivity({
  activities,
}: RecentActivityProps) {
  const statusConfig = {
    success: {
      icon: CheckCircle2,
      color: 'text-success',
      label: 'Completed',
    },
    pending: {
      icon: Clock3,
      color: 'text-warning',
      label: 'Pending',
    },
    warning: {
      icon: AlertCircle,
      color: 'text-danger',
      label: 'Attention',
    },
  }

  return (
    <Card padding="lg">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Recent Activity
          </h3>

          <p className="mt-1 text-sm text-text-secondary">
            Latest updates from your workspace.
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Activity size={20} />
        </div>
      </div>

      {activities.length === 0 ? (
        <div className="py-8 text-center">
          <Activity
            size={30}
            className="mx-auto text-text-secondary"
          />

          <p className="mt-3 text-sm font-medium text-text-primary">
            No recent activity
          </p>

          <p className="mt-1 text-xs text-text-secondary">
            Your latest updates will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {activities.map((activity) => {
            const status =
              statusConfig[activity.status ?? 'pending']

            const StatusIcon = status.icon

            return (
              <div
                key={activity.id}
                className="flex gap-3"
              >
                <div className={`mt-0.5 shrink-0 ${status.color}`}>
                  <StatusIcon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-text-primary">
                      {activity.title}
                    </p>

                    <span className="text-xs text-text-secondary">
                      {activity.time}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-text-secondary">
                    {activity.description}
                  </p>

                  <span className={`mt-2 inline-block text-xs font-medium ${status.color}`}>
                    {status.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}
