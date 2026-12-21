import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { api } from '../api.js'
import { useApp } from '../AppContext.jsx'
import { PageHeader } from '../components/ui.jsx'

export default function CreateBatch() {
  const nav = useNavigate()
  const { refresh, setSelectedBatchId } = useApp()
  const [form, setForm] = useState({ hostel_name: '', delivery_window: '', max_members: 10 })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setErr('')
    const body = { hostel_name: form.hostel_name.trim(), delivery_window: form.delivery_window.trim(), max_members: Number(form.max_members) }
    if (body.hostel_name.length < 2) return setErr('Hostel name needs at least 2 characters.')
    if (body.delivery_window.length < 2) return setErr('Enter a delivery window, e.g. 8:00–8:30 PM.')
    if (!(body.max_members >= 2 && body.max_members <= 100)) return setErr('Maximum members must be between 2 and 100.')
    setBusy(true)
    try {
      const batch = await api.createBatch(body)
      setSelectedBatchId(batch.batch_id)
      await refresh()
      nav('/my-cart')
    } catch (e2) { setErr(e2.message) } finally { setBusy(false) }
  }

  return (
    <>
      <PageHeader title="Create a batch" subtitle="You’ll be the first member. Pick a window your hostel can agree on." />
      <form className="card form" onSubmit={submit}>
        <label className="field"><span>Hostel name</span>
          <input value={form.hostel_name} onChange={set('hostel_name')} maxLength={100} placeholder="e.g. Hostel 7, Block B" required /></label>
        <label className="field"><span>Delivery window</span>
          <input value={form.delivery_window} onChange={set('delivery_window')} maxLength={50} placeholder="e.g. 8:00–8:30 PM" required /></label>
        <label className="field"><span>Maximum members</span>
          <input type="number" min={2} max={100} value={form.max_members} onChange={set('max_members')} required /></label>
        {err && <p className="form-error" role="alert">{err}</p>}
        <button className="btn primary" disabled={busy}>{busy && <Loader2 className="spin" size={16} />} Create batch</button>
      </form>
    </>
  )
}
