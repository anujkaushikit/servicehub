
import { CalendarDays } from 'lucide-react'

interface DashboardHeaderProps {
  title: string
  description: string
  workspaceName?: string
}

function getTodayDate() {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export default function DashboardHeader({
  title,
  description,
  workspaceName,
}: DashboardHeaderProps) {
  const today = getTodayDate()

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
          {title}
        </h1>

        {workspaceName && (
          <p className="mt-1 text-sm font-semibold text-primary">
            {workspaceName}
          </p>
        )}

        <p className="mt-2 text-sm text-text-secondary">
          {description}
        </p>
      </div>

      <div className="flex w-fit items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5">
        <CalendarDays size={18} className="text-primary" />
        <span className="text-sm font-medium text-text-primary">
          {today}
        </span>
      </div>
    </div>
  )
}
