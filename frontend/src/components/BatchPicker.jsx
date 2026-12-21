import { useApp } from '../AppContext.jsx'

export default function BatchPicker({ label = 'Delivery batch' }) {
  const { batches, selectedBatchId, setSelectedBatchId } = useApp()
  return (
    <label className="field">
      <span>{label}</span>
      <select value={selectedBatchId} onChange={(e) => setSelectedBatchId(e.target.value)}>
        <option value="">Select a batch…</option>
        {batches.map((b) => (
          <option key={b.batch_id} value={b.batch_id}>
            {b.hostel_name} · {b.delivery_window} ({b.current_members}/{b.max_members})
          </option>
        ))}
      </select>
    </label>
  )
}
