import { Clock, Home, Users } from 'lucide-react'
import { MemberBar, StatusBadge } from './ui.jsx'

export default function BatchCard({ batch, children, selected }) {
  return (
    <article className={`card batch ${selected ? 'selected' : ''}`}>
      <div className="row between">
        <h3><Home size={17} /> {batch.hostel_name}</h3>
        <StatusBadge status={batch.status} />
      </div>
      <div className="meta">
        <span><Clock size={15} /> {batch.delivery_window}</span>
        <span><Users size={15} /> {batch.current_members} / {batch.max_members} members</span>
      </div>
      <MemberBar current={batch.current_members} max={batch.max_members} />
      {children && <div className="row actions">{children}</div>}
    </article>
  )
}
