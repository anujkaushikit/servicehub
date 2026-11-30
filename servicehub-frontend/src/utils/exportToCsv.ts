
interface ExportToCsvOptions<T> {
  data: T[]
  columns: {
    key: keyof T
    label: string
  }[]
  fileName: string
}

export function exportToCsv<T>({
  data,
  columns,
  fileName,
}: ExportToCsvOptions<T>) {
  if (data.length === 0) {
    alert('No records available to export.')
    return
  }

  const escapeCsvValue = (value: unknown) => {
    const stringValue = String(value ?? '')
    return `"${stringValue.replace(/"/g, '""')}"`
  }

  const headers = columns
    .map(column => escapeCsvValue(column.label))
    .join(',')

  const rows = data.map(row =>
    columns
      .map(column =>
        escapeCsvValue(row[column.key])
      )
      .join(',')
  )

  const csvContent = [headers, ...rows].join('\n')

  const blob = new Blob(
    ['\uFEFF' + csvContent],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${fileName}.csv`
  link.click()

  URL.revokeObjectURL(url)
}
