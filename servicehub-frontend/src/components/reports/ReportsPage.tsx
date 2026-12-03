
import { useState } from 'react'
import { FileBarChart } from 'lucide-react'

import { Download } from 'lucide-react'
import { exportToCsv } from '../../utils/exportToCsv'

import DashboardHeader from '../dashboard/DashboardHeader'
import Card from '../ui/Card'
import ReportMetrics from './ReportMetrics'
import ReportChart from './ReportChart'
import ReportPeriodFilter from './ReportPeriodFilter'

import { reportsConfig } from '../../config/reports.config'
import type { WorkspaceType } from '../../types/dashboard.types'

interface ReportsPageProps {
  workspace: WorkspaceType
}

export default function ReportsPage({
  workspace,
}: ReportsPageProps) {
  const reports = reportsConfig[workspace]

  const [selectedReport, setSelectedReport] = useState(0)
  const [selectedMonths, setSelectedMonths] = useState(12)

  const activeReport = reports[selectedReport]

  const filteredChartData = activeReport.chartData.slice(
    -selectedMonths,
  )
  const handleExport = () => {
    const exportData = filteredChartData.map(point => ({
      Report: activeReport.title,
      Month: point.label,
      Value: point.value,
    }))

    exportToCsv({
      data: exportData,
      columns: [
        { key: 'Report', label: 'Report' },
        { key: 'Month', label: 'Month' },
        { key: 'Value', label: 'Value' },
      ],
      fileName: activeReport.title.toLowerCase().replace(/\s+/g, '-'),
    })
  }
  return (
    <div className="w-full space-y-8">
      <DashboardHeader
        title="Business Reports"
        description="Analyze your workspace performance and business activities."
      />

      <Card padding="lg">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileBarChart size={21} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              Select Report
            </h3>
            <p className="text-sm text-text-secondary">
              Choose a report to view its performance.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {reports.map((report, index) => (
            <button
              key={report.title}
              type="button"
              onClick={() => setSelectedReport(index)}
              className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${
                selectedReport === index
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-text-secondary hover:border-primary'
              }`}
            >
              {report.title}
            </button>
          ))}
        </div>
      </Card>

      <div>
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-text-primary">
            {activeReport.title}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {activeReport.description}
          </p>
        </div>

        <ReportMetrics metrics={activeReport.metrics} />
      </div>

      <Card padding="lg">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              Reporting Period
            </h3>
            <p className="text-sm text-text-secondary">
              Filter chart data by month.
            </p>
          </div>

          <ReportPeriodFilter
            value={selectedMonths}
            onChange={setSelectedMonths}
          />
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
            <Download size={16} />
            Export CSV
            </button>
        </div>

        <ReportChart
          title={activeReport.chartTitle}
          data={filteredChartData}
          valuePrefix={workspace === 'shop' ? '₹' : ''}
        />
      </Card>
    </div>
  )
}
