import { Link } from 'react-router-dom'
import { Plus, Truck, Users, Layers } from 'lucide-react'
import { useApp } from '../AppContext.jsx'
import { Empty, ErrorState, Loading, PageHeader, Stat } from '../components/ui.jsx'
import BatchCard from '../components/BatchCard.jsx'

export default function Dashboard() {
  const { batches, loading, error, refresh, setSelectedBatchId, selectedBatchId } = useApp()
  const open = batches.filter((b) => b.status !== 'FULL')
  const people = batches.reduce((s, b) => s + b.current_members, 0)

  return (
    <>
      <PageHeader
        title="Hostel batches"
        subtitle="Group your hostel’s orders into one delivery run."
        action={<Link to="/create" className="btn primary"><Plus size={18} /> Create batch</Link>}
      />
      {loading ? <Loading label="Loading batches…" /> : error ? <ErrorState message={error} onRetry={refresh} /> : (
        <>
          <div className="stats">
            <Stat icon={Layers} label="Active batches" value={batches.length} />
            <Stat icon={Truck} label="Open to join" value={open.length} />
            <Stat icon={Users} label="Participants" value={people} />
          </div>
          {batches.length === 0 ? (
            <Empty title="No batches yet" text="Create the first batch for your hostel."
              action={<Link to="/create" className="btn primary"><Plus size={16} /> Create batch</Link>} />
          ) : (
            <div className="grid">
              {batches.map((b) => (
                <BatchCard key={b.batch_id} batch={b} selected={b.batch_id === selectedBatchId}>
                  <Link className="btn ghost" to="/group-cart" onClick={() => setSelectedBatchId(b.batch_id)}>View group cart</Link>
                  {b.status !== 'FULL' && <Link className="btn soft" to="/join">Join</Link>}
                </BatchCard>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}
