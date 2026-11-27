
export type WorkspaceType = 'shop' | 'company'

export interface DashboardStat {
  id: string
  title: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  description?: string
  icon: string
}

export interface QuickAction {
  id: string
  label: string
  description: string
  icon: string
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  time: string
  status?: 'success' | 'pending' | 'warning'
}

export interface DashboardConfig {
  title: string
  description: string
  stats: DashboardStat[]
  quickActions: QuickAction[]
  activities: ActivityItem[]
}
