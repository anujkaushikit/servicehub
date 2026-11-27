
import DashboardHeader from '../../components/dashboard/DashboardHeader'
import DashboardStats from '../../components/dashboard/DashboardStats'
import QuickActions from '../../components/dashboard/QuickActions'
import RecentActivity from '../../components/dashboard/RecentActivity'

import { dashboardConfig } from '../../config/dashboard.config'

import type { WorkspaceType } from '../../types/dashboard.types'

interface DashboardPageProps {
  workspace: WorkspaceType
  onActionClick?: (actionId: string) => void
}

export default function DashboardPage({
  workspace,
  onActionClick,
}: DashboardPageProps) {
  const config = dashboardConfig[workspace]

  return (
    <div className="w-full space-y-8">

      {/* Dashboard Header */}
      <DashboardHeader
        title={config.title}
        description={config.description}
      />

      {/* Dashboard Statistics */}
      <DashboardStats
        stats={config.stats}
      />

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <QuickActions
          actions={config.quickActions}
          onActionClick={onActionClick}
        />

        <RecentActivity
          activities={config.activities}
        />

      </div>
    </div>
  )
}
