import { useEffect, useMemo, useState } from 'react'
import api from '../api'

const badgeClasses = {
  Scheduled: 'bg-amber-100 text-amber-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-800',
  Paid: 'bg-emerald-100 text-emerald-800',
  Unpaid: 'bg-rose-100 text-rose-800',
}

function displayValue(value, field) {
  if (value && typeof value === 'object') return value[field.labelKey || 'name'] || '—'
  if (value === undefined || value === null || value === '') return '—'
  return String(value)
}

function getErrorMessage(error) {
  return error.response?.data?.message || 'Could not save this record. Please try again.'
}

export default function ResourcePage({ config }) {
  const [records, setRecords] = useState([])
  const [options, setOptions] = useState({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  async function loadRecords() {
    setLoading(true)
    try {
      const response = await api.get(config.api)
      setRecords(response.data)
    } catch {
      setRecords([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    api.get(config.api)
      .then((response) => { if (active) setRecords(response.data) })
      .catch(() => { if (active) setRecords([]) })
      .finally(() => { if (active) setLoading(false) })
    const refFields = config.fields.filter((field) => field.type === 'ref')
    Promise.all(refFields.map((field) => api.get(field.api)))
      .then((responses) => {
        const nextOptions = {}
        refFields.forEach((field, index) => { nextOptions[field.name] = responses[index].data })
        if (active) setOptions(nextOptions)
      })
      .catch(() => { if (active) setOptions({}) })
    return () => { active = false }
  }, [config])

  const shownRecords = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return records
    return records.filter((record) => config.fields.some((field) =>
      displayValue(record[field.name], field).toLowerCase().includes(term),
    ))
  }, [config.fields, records, search])

  function openForm(record = null) {
    const initial = {}
    config.fields.forEach((field) => {
      const value = record?.[field.name]
      initial[field.name] = value && typeof value === 'object'
        ? value._id
        : (value ?? field.default ?? (field.type === 'select' ? field.options?.[0] : '') ?? '')
    })
    setEditing(record || {})
    setForm(initial)
    setFormError('')
  }

  async function saveRecord(event) {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    const payload = { ...form }
    config.fields.filter((field) => field.type === 'number').forEach((field) => {
      if (payload[field.name] !== '') payload[field.name] = Number(payload[field.name])
      else delete payload[field.name]
    })
    try {
      if (editing?._id) await api.put(`${config.api}/${editing._id}`, payload)
      else await api.post(config.api, payload)
      setEditing(null)
      await loadRecords()
    } catch (error) {
      setFormError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  async function deleteRecord(record) {
    if (!window.confirm(`Delete this ${config.title.toLowerCase().replace(/s$/, '')}?`)) return
    try {
      await api.delete(`${config.api}/${record._id}`)
      await loadRecords()
    } catch (error) {
      window.alert(getErrorMessage(error))
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">CareClinic records</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">{config.title}</h1>
          {config.note && <p className="mt-2 text-sm text-slate-600">{config.note}</p>}
        </div>
        <button onClick={() => openForm()} className="rounded-md bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">+ {config.addLabel}</button>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-4">
          <label className="block max-w-sm">
            <span className="sr-only">Search {config.title.toLowerCase()}</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{config.fields.map((field) => <th key={field.name} className="px-4 py-3 font-semibold">{field.label}</th>)}<th className="px-4 py-3 text-right font-semibold">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? <tr><td colSpan={config.fields.length + 1} className="px-4 py-10 text-center text-slate-500">Loading records...</td></tr>
                : shownRecords.length === 0 ? <tr><td colSpan={config.fields.length + 1} className="px-4 py-10 text-center text-slate-500">No records found.</td></tr>
                  : shownRecords.map((record) => <tr key={record._id} className="hover:bg-slate-50">
                    {config.fields.map((field) => {
                      const value = displayValue(record[field.name], field)
                      return <td key={field.name} className="max-w-xs px-4 py-3 text-slate-700">{badgeClasses[value] ? <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${badgeClasses[value]}`}>{value}</span> : <span className="block truncate">{value}</span>}</td>
                    })}
                    <td className="whitespace-nowrap px-4 py-3 text-right"><button onClick={() => openForm(record)} className="mr-3 font-medium text-teal-700 hover:text-teal-900">Edit</button><button onClick={() => deleteRecord(record)} className="font-medium text-rose-700 hover:text-rose-900">Delete</button></td>
                  </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      {editing !== null && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null) }}>
        <div role="dialog" aria-modal="true" aria-labelledby="record-form-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4"><h2 id="record-form-title" className="text-lg font-bold text-slate-900">{editing?._id ? `Edit ${config.title}` : config.addLabel}</h2><button onClick={() => setEditing(null)} aria-label="Close form" className="rounded p-1 text-2xl leading-none text-slate-500 hover:bg-slate-100">×</button></div>
          <form onSubmit={saveRecord} className="space-y-5 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {config.fields.map((field) => <label key={field.name} className={`block ${field.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                <span className="mb-1.5 block text-sm font-medium text-slate-700">{field.label}{field.required && <span className="text-rose-600"> *</span>}</span>
                {field.type === 'textarea' ? <textarea required={field.required} rows={3} value={form[field.name] || ''} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />
                  : field.type === 'select' || field.type === 'ref' ? <select required={field.required} value={form[field.name] || ''} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"><option value="">Select {field.label.toLowerCase()}</option>{(field.type === 'select' ? field.options : options[field.name] || []).map((option) => {
                    const optionValue = field.type === 'select' ? option : option._id
                    const optionLabel = field.type === 'select' ? option : option[field.labelKey || 'name']
                    return <option key={optionValue} value={optionValue}>{optionLabel}</option>
                  })}</select>
                    : <input type={field.type} required={field.required} min={field.type === 'number' ? '0' : undefined} max={field.name === 'age' ? '120' : undefined} value={form[field.name] || ''} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" />}
              </label>)}
            </div>
            {formError && <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-800">{formError}</p>}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4"><button type="button" onClick={() => setEditing(null)} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button><button disabled={saving} className="rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60">{saving ? 'Saving...' : 'Save record'}</button></div>
          </form>
        </div>
      </div>}
    </section>
  )
}