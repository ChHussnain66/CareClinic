import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/patients', label: 'Patients' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/records', label: 'Medical Records' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/medicines', label: 'Medicines' },
  { to: '/billing', label: 'Billing' },
  { to: '/reports', label: 'Reports' },
]

function SidebarContent({ onLogout, onNavigate }) {
  return <>
    <div className="border-b border-teal-800 px-6 py-6"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">Clinic workspace</p><p className="mt-1 text-2xl font-bold text-white">CareClinic</p></div>
    <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main navigation">{navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.end} onClick={onNavigate} className={({ isActive }) => `block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-teal-700 text-white' : 'text-teal-100 hover:bg-teal-800 hover:text-white'}`}>{item.label}</NavLink>)}</nav>
    <div className="border-t border-teal-800 p-3"><button onClick={onLogout} className="w-full rounded-md px-3 py-2.5 text-left text-sm font-medium text-teal-100 hover:bg-teal-800 hover:text-white">Log out</button></div>
  </>
}

export default function Layout({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const currentTitle = navItems.find((item) => item.to === location.pathname)?.label || 'CareClinic'

  function logout() {
    localStorage.removeItem('careclinic-token')
    onLogout()
  }

  return <div className="min-h-screen bg-slate-100 md:flex">
    <aside className="print:hidden hidden w-64 shrink-0 flex-col bg-teal-900 md:flex"><SidebarContent onLogout={logout} onNavigate={() => setMenuOpen(false)} /></aside>
    {menuOpen && <div className="print:hidden fixed inset-0 z-40 md:hidden"><button aria-label="Close menu" className="absolute inset-0 bg-slate-950/50" onClick={() => setMenuOpen(false)} /><aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-teal-900 shadow-xl"><SidebarContent onLogout={logout} onNavigate={() => setMenuOpen(false)} /></aside></div>}
    <div className="min-w-0 flex-1">
      <header className="print:hidden flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7"><div className="flex items-center gap-3"><button onClick={() => setMenuOpen(true)} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 md:hidden">Menu</button><p className="font-semibold text-slate-800">{currentTitle}</p></div><span className="text-sm text-slate-500">Demo workspace</span></header>
      <main className="mx-auto max-w-7xl p-4 sm:p-7"><Outlet /></main>
    </div>
  </div>
}