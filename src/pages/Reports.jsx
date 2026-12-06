import { useEffect, useState } from 'react'
import api from '../api'
import BarChart from '../components/BarChart'

function ReportStat({ label, value }) {
  return <div className="rounded-lg border border-slate-200 bg-white p-5"><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">{value}</p></div>
}

export default function Reports() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { api.get('/stats').then((response) => setStats(response.data)).catch(() => setError('Report data could not be loaded.')) }, [])
  const totalBilled = (stats?.billing.Paid || 0) + (stats?.billing.Unpaid || 0)

  return <section className="space-y-6">
    <div className="print:hidden flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Clinic overview</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Reports</h1></div><button onClick={() => window.print()} className="rounded-md bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">Print report</button></div>
    <div className="hidden print:block"><h1 className="text-2xl font-bold">CareClinic Report</h1><p className="mt-1 text-sm text-slate-600">Clinic activity summary</p></div>
    {error && <p role="alert" className="rounded-md bg-rose-50 p-4 text-rose-800">{error}</p>}
    {!stats && !error ? <p className="py-16 text-center text-slate-600">Loading reports...</p> : stats && <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><ReportStat label="Patients" value={stats.patients} /><ReportStat label="Doctors" value={stats.doctors} /><ReportStat label="Total billed" value={`PKR ${totalBilled.toLocaleString()}`} /><ReportStat label="Unpaid" value={`PKR ${stats.billing.Unpaid.toLocaleString()}`} /></div>
      <div className="grid gap-6 lg:grid-cols-2"><section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="mb-5 font-bold text-slate-900">Appointments by status</h2><BarChart data={stats.appointmentsByStatus} /></section><section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="mb-5 font-bold text-slate-900">Billing by status</h2><BarChart data={stats.billing} currency /></section></div>
    </>}
  </section>
}