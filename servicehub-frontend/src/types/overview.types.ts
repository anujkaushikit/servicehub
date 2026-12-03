
export type OverviewPeriod = '7days' | '30days' | '90days' | '12months'

export interface OverviewMetric {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  description: string
  icon: string
}

export interface ChartDataPoint {
  label: string
  value: number
}

export interface OverviewConfig {
  metrics: OverviewMetric[]
  chartTitle: string
  chartDescription: string
  chartData: ChartDataPoint[]
}
