import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import { api } from '../api.js'
import { inr } from '../data/menu.js'
import { useApp } from '../AppContext.jsx'
import { Empty, ErrorState, Loading, PageHeader, Stat } from '../components/ui.jsx'
import BatchPicker from '../components/BatchPicker.jsx'
import { ShoppingBag, Users, UtensilsCrossed, Wallet } from 'lucide-react'

export default function GroupCart() {
  const { selectedBatchId } = useApp()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!selectedBatchId) { setData(null); return }
    setLoading(true); setError('')
    try { setData(await api.getCart(selectedBatchId)) }
    catch (e) { setError(e.message); setData(null) }
    finally { setLoading(false) }
  }, [selectedBatchId])
  useEffect(() => { load() }, [load])

  return (
    <>
      <PageHeader title="Group cart" subtitle="Identical items from everyone, combined into one order."
        action={<button className="btn ghost" onClick={load} disabled={!selectedBatchId || loading}><RefreshCw size={16} /> Refresh</button>} />
      <div className="card form narrow"><BatchPicker /></div>
      {!selectedBatchId ? <Empty title="No batch selected" text="Select a batch above, or join one first." action={<Link to="/join" className="btn primary">Join batch</Link>} />
        : loading ? <Loading label="Loading group cart…" />
        : error ? <ErrorState message={error} onRetry={load} />
        : data && (
          <>
            <p className="muted">{data.hostel_name} · {data.delivery_window}</p>
            <div className="stats">
              <Stat icon={Users} label="Participants with items" value={data.participant_count} />
              <Stat icon={UtensilsCrossed} label="Distinct items" value={data.distinct_items} />
              <Stat icon={ShoppingBag} label="Total quantity" value={data.total_item_quantity} />
              <Stat icon={Wallet} label="Group total" value={inr(data.items_subtotal)} tone="accent" />
            </div>
            {data.items.length === 0 ? <Empty title="No items yet" text="Nobody has added food to this batch." action={<Link to="/my-cart" className="btn primary">Add items</Link>} /> : (
              <div className="card table-wrap">
                <table>
                  <thead><tr><th>Item</th><th className="num">Qty</th><th className="num">Unit price</th><th className="num">Subtotal</th></tr></thead>
                  <tbody>
                    {data.items.map((i, k) => (
                      <tr key={k}><td>{i.item_name}</td><td className="num">{i.total_quantity}</td><td className="num">{inr(i.unit_price)}</td><td className="num">{inr(i.line_total)}</td></tr>
                    ))}
                  </tbody>
                  <tfoot><tr><td colSpan={3}>Group total (items only)</td><td className="num">{inr(data.items_subtotal)}</td></tr></tfoot>
                </table>
              </div>
            )}
          </>
        )}
    </>
  )
}
