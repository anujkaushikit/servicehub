

interface ReportPeriodFilterProps {
  value: number
  onChange: (value: number) => void
}

const periods = [
  { label: 'Last 3 Months', value: 3 },
  { label: 'Last 6 Months', value: 6 },
  { label: 'Last 12 Months', value: 12 },
]

export default function ReportPeriodFilter({
  value,
  onChange,
}: ReportPeriodFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {periods.map(period => (
        <button
          key={period.value}
          type="button"
          onClick={() => onChange(period.value)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            value === period.value
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}