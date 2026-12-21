import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { api } from '../api.js'
import { useApp } from '../AppContext.jsx'
import { Empty, ErrorState, Loading, Notice, PageHeader } from '../components/ui.jsx'
import BatchCard from '../components/BatchCard.jsx'

export default function JoinBatch() {
  const { batches, loading, error, refresh, selectedBatchId, setSelectedBatchId } = useApp()
  const [busyId, setBusyId] = useState('')
  const [msg, setMsg] = useState(null)

  const join = async (b) => {
    setBusyId(b.batch_id); setMsg(null)
    try {
      await api.joinBatch(b.batch_id)
      setSelectedBatchId(b.batch_id)
      setMsg({ ok: true, text: `You joined ${b.hostel_name}.` })
      await refresh()
    } catch (e) { setMsg({ ok: false, text: e.message }); refresh() }
    finally { setBusyId('') }
  }

  return (
    <>
      <PageHeader title="Join a batch" subtitle="Pick your hostel’s batch, then add your food." />
      <Notice>The backend’s join call doesn’t take a name or user, so it only increments the member count. Join once per person.</Notice>
      {msg && <p className={msg.ok ? 'form-ok' : 'form-error'} role="status">{msg.ok && <CheckCircle2 size={16} />} {msg.text} {msg.ok && <Link to="/my-cart">Go to My cart</Link>}</p>}
      {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={refresh} /> : batches.length === 0 ? (
        <Empty title="No batches to join" text="Create one for your hostel first." action={<Link to="/create" className="btn primary">Create batch</Link>} />
      ) : (
        <div className="grid">
          {batches.map((b) => {
            const full = b.status === 'FULL' || b.current_members >= b.max_members
            return (
              <BatchCard key={b.batch_id} batch={b} selected={b.batch_id === selectedBatchId}>
                <button className="btn primary" disabled={full || busyId === b.batch_id} onClick={() => join(b)}>
                  {busyId === b.batch_id && <Loader2 className="spin" size={16} />} {full ? 'Batch full' : 'Join batch'}
                </button>
                <button className="btn ghost" onClick={() => setSelectedBatchId(b.batch_id)}>
                  {b.batch_id === selectedBatchId ? 'Selected' : 'Select'}
                </button>
              </BatchCard>
            )
          })}
        </div>
      )}
    </>
  )
}
