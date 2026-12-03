
import DashboardPage from '../dashboard/DashboardPage'
import OverviewChart from './OverviewChart'

import { overviewConfig } from '../../config/overview.config'
import type { WorkspaceType } from '../../types/dashboard.types'

interface OverviewPageProps {
  workspace: WorkspaceType
}

export default function OverviewPage({
  workspace,
}: OverviewPageProps) {
  const config = overviewConfig[workspace]

  return (
    <div className="w-full space-y-8">
      <DashboardPage workspace={workspace} />

      <OverviewChart
        title={config.chartTitle}
        description={config.chartDescription}
        data={config.chartData}
        valuePrefix={workspace === 'shop' ? '₹' : ''}
      />
    </div>
  )
}
