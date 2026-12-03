
import OverviewMetricCard from './OverviewMetricCard'
import type { OverviewMetric } from '../../types/overview.types'

interface OverviewMetricsProps {
  metrics: OverviewMetric[]
}

export default function OverviewMetrics({
  metrics,
}: OverviewMetricsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <OverviewMetricCard
          key={metric.id}
          metric={metric}
        />
      ))}
    </div>
  )
}
