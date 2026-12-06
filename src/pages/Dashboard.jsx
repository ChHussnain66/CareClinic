import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import BarChart from '../components/BarChart'

function Stat({ label, value, note }) {
  return <div className="rounded-lg border border-slate-200 bg-white p-5"><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold tabular-nums text-slate-900">{value ?? '—'}</p><p className="mt-1 text-xs text-slate-500">{note}</p></div>
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/stats').then((response) => setStats(response.data)).catch(() => setError('Dashboard data could not be loaded. Check the API and database connection.')).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="py-16 text-center text-slate-600">Loading dashboard...</p>
  if (error) return <p role="alert" className="rounded-md bg-rose-50 p-4 text-rose-800">{error}</p>

  return <section className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Clinic overview</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Dashboard</h1></div><Link to="/appointments" className="rounded-md bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">Schedule appointment</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Registered patients" value={stats.patients} note="All clinic records" /><Stat label="Today's appointments" value={stats.todayAppointments} note="Local calendar day" /><Stat label="Doctors" value={stats.doctors} note="Available in the directory" /><Stat label="Medicine units" value={stats.medicineUnits} note="Across all inventory" /></div>
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-5"><div className="mb-5 flex items-center justify-between"><h2 className="font-bold text-slate-900">Upcoming appointments</h2><Link to="/appointments" className="text-sm font-semibold text-teal-700 hover:text-teal-900">View all</Link></div>
        {stats.upcomingAppointments.length === 0 ? <p className="py-5 text-sm text-slate-500">No upcoming appointments.</p> : <div className="divide-y divide-slate-100">{stats.upcomingAppointments.map((item) => <div key={item._id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"><div><p className="font-medium text-slate-800">{item.patient?.name || 'Unknown patient'}</p><p className="text-sm text-slate-500">{item.doctor?.name || 'Unknown doctor'}</p></div><p className="text-sm tabular-nums text-slate-600">{[item.date, item.time].filter(Boolean).join(' · ')}</p></div>)}</div>}
      </section>
      <section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="mb-5 font-bold text-slate-900">Appointments by status</h2><BarChart data={stats.appointmentsByStatus} /></section>
      <section className="rounded-lg border border-slate-200 bg-white p-5 xl:col-span-2"><div className="mb-4 flex items-center justify-between"><h2 className="font-bold text-slate-900">Recent patient registrations</h2><Link to="/patients" className="text-sm font-semibold text-teal-700 hover:text-teal-900">Manage patients</Link></div>
        {stats.recentPatients.length === 0 ? <p className="py-5 text-sm text-slate-500">No patient records yet.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[500px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr><th className="pb-2 font-semibold">Patient</th><th className="pb-2 font-semibold">Age</th><th className="pb-2 font-semibold">Phone</th><th className="pb-2 font-semibold">Registered</th></tr></thead><tbody className="divide-y divide-slate-100">{stats.recentPatients.map((patient) => <tr key={patient._id}><td className="py-3 font-medium text-slate-800">{patient.name}</td><td className="py-3 text-slate-600">{patient.age ?? '—'}</td><td className="py-3 text-slate-600">{patient.phone || '—'}</td><td className="py-3 text-slate-600">{new Date(patient.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}
      </section>
    </div>
  </section>
}