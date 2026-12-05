
import DashboardHeader from './DashboardHeader'
import DashboardStats from './DashboardStats'
import QuickActions from './QuickActions'
import RecentActivity from './RecentActivity'
import { dashboardConfig } from '../../config/dashboard.config'
import { getWorkspace } from '../../utils/workspaceStorage'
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
  const workspaceData = getWorkspace(workspace)

  const workspaceName =
    workspaceData?.details.businessName ||
    workspaceData?.details.companyName ||
    ''

  return (
    <div className="w-full space-y-8">
      <DashboardHeader
        title={config.title}
        description={config.description}
        workspaceName={workspaceName}
      />

      <DashboardStats stats={config.stats} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <QuickActions
          actions={config.quickActions}
          onActionClick={onActionClick}
        />

        <RecentActivity activities={config.activities} />
      </div>
    </div>
  )
}
