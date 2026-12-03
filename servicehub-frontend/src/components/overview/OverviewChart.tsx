
import { TrendingUp } from 'lucide-react'
import Card from '../ui/Card'
import type { ChartDataPoint } from '../../types/overview.types'

interface OverviewChartProps {
  title: string
  description: string
  data: ChartDataPoint[]
  valuePrefix?: string
}

export default function OverviewChart({
  title,
  description,
  data,
  valuePrefix = '',
}: OverviewChartProps) {
  const maxValue = Math.max(...data.map((item) => item.value), 1)

  return (
    <Card padding="lg">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {title}
          </h3>

          <p className="mt-1 text-sm text-text-secondary">
            {description}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <TrendingUp size={20} />
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-12 text-center text-sm text-text-secondary">
          No chart data available.
        </div>
      ) : (
        <>
          <div className="flex h-64 items-end gap-2 border-b border-border pb-2 sm:gap-4">
            {data.map((item) => {
              const height = (item.value / maxValue) * 100

              return (
                <div
                  key={item.label}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  title={`${item.label}: ${valuePrefix}${item.value.toLocaleString('en-IN')}`}
                >
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-primary/70 transition-all duration-300 group-hover:bg-primary"
                      style={{ height: `${height}%` }}
                    />
                  </div>

                  <span className="text-xs text-text-secondary">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-text-secondary">
              {data.length} data points
            </span>

            <span className="text-sm font-semibold text-text-primary">
              {valuePrefix}
              {data[data.length - 1].value.toLocaleString('en-IN')}
            </span>
          </div>
        </>
      )}
    </Card>
  )
}
