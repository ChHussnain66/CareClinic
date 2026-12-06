const colors = {
  Scheduled: 'bg-amber-500',
  Completed: 'bg-emerald-600',
  Cancelled: 'bg-rose-500',
  Paid: 'bg-emerald-600',
  Unpaid: 'bg-rose-500',
}

export default function BarChart({ data, currency = false }) {
  const entries = Object.entries(data || {})
  const maxValue = Math.max(...entries.map(([, value]) => Number(value) || 0), 0)
  if (entries.length === 0) return <p className="text-sm text-slate-500">No chart data available.</p>

  return <div className="space-y-4">{entries.map(([label, rawValue]) => {
    const value = Number(rawValue) || 0
    const width = value === 0 ? 0 : Math.max(4, (value / maxValue) * 100)
    return <div key={label}>
      <div className="mb-1.5 flex justify-between gap-4 text-sm"><span className="font-medium text-slate-700">{label}</span><span className="tabular-nums text-slate-600">{currency ? `PKR ${value.toLocaleString()}` : value}</span></div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${colors[label] || 'bg-teal-700'}`} style={{ width: `${width}%` }} /></div>
    </div>
  })}</div>
}