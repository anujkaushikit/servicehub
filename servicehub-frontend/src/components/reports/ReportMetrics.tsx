
import ReportMetricCard from './ReportMetricCard'
import type { ReportMetric } from '../../types/report.types'

interface ReportMetricsProps {
  metrics: ReportMetric[]
}

export default function ReportMetrics({
  metrics,
}: ReportMetricsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <ReportMetricCard
          key={metric.id}
          metric={metric}
        />
      ))}
    </div>
  )
}
