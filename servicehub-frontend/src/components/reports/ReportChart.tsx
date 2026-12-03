
import OverviewChart from '../overview/OverviewChart'
import type { ReportDataPoint } from '../../types/report.types'

interface ReportChartProps {
  title: string
  data: ReportDataPoint[]
  valuePrefix?: string
}

export default function ReportChart({
  title,
  data,
  valuePrefix = '',
}: ReportChartProps) {
  return (
    <OverviewChart
      title={title}
      description="Performance over the selected reporting period."
      data={data}
      valuePrefix={valuePrefix}
    />
  )
}
