
export type ReportPeriod =
  | '7days'
  | '30days'
  | '90days'
  | '12months'

export type ReportCategory =
  | 'revenue'
  | 'customers'
  | 'bookings'
  | 'products'
  | 'employees'
  | 'departments'
  | 'tasks'
  | 'projects'

export interface ReportMetric {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  description: string
  icon: string
}

export interface ReportDataPoint {
  label: string
  value: number
}

export interface ReportConfig {
  title: string
  description: string
  metrics: ReportMetric[]
  chartTitle: string
  chartData: ReportDataPoint[]
}
