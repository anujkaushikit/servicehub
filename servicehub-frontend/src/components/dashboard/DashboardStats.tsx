
import StatCard from './StatCard'
import type { DashboardStat } from '../../types/dashboard.types'

interface DashboardStatsProps {
  stats: DashboardStat[]
}

export default function DashboardStats({
  stats,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          stat={stat}
        />
      ))}
    </div>
  )
}
