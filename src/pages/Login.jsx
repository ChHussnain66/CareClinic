import { useState } from 'react'
import api from '../api'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await api.post('/auth/login', { username, password })
      localStorage.setItem('careclinic-token', response.data.token)
      onLogin()
    } catch (loginError) {
      setError(loginError.response?.data?.message || 'Unable to log in. Check that the server is running.')
    } finally {
      setLoading(false)
    }
  }

  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
    <div className="grid w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:grid-cols-[1fr_1.05fr]">
      <section className="flex flex-col justify-between bg-teal-900 p-8 text-white sm:p-10"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-200">Clinic workspace</p><h1 className="mt-4 text-4xl font-bold">CareClinic</h1><p className="mt-3 max-w-xs leading-6 text-teal-100">A simple place to organize everyday clinic records and appointments.</p></div><p className="mt-14 text-sm text-teal-200">Student demonstration · fictional data only</p></section>
      <section className="p-8 sm:p-10"><h2 className="text-2xl font-bold text-slate-900">Sign in</h2><p className="mt-1 text-sm text-slate-600">Use your clinic workspace account.</p>
        <form onSubmit={submit} className="mt-7 space-y-5">
          <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Username</span><input autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" /></label>
          <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span><input autoComplete="current-password" required type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2.5 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" /></label>
          <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} className="size-4 accent-teal-700" />Show password</label>
          {error && <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}
          <button disabled={loading} className="w-full rounded-md bg-teal-700 px-4 py-2.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-60">{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="mt-6 rounded-md bg-slate-50 px-3 py-2.5 text-sm text-slate-600">Demo login: <span className="font-semibold text-slate-800">admin</span> / <span className="font-semibold text-slate-800">clinic123</span></p>
      </section>
    </div>
  </main>
}