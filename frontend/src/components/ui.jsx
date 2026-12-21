import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react'

export function PageHeader({ title, subtitle, action }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}

export function Loading({ label = 'Loading…' }) {
  return <div className="state"><Loader2 className="spin" size={26} /><p>{label}</p></div>
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state error" role="alert">
      <AlertTriangle size={28} />
      <p><strong>Something went wrong</strong></p>
      <p className="muted">{message}</p>
      {onRetry && <button className="btn ghost" onClick={onRetry}><RefreshCw size={16} /> Try again</button>}
    </div>
  )
}

export function Empty({ title, text, action }) {
  return (
    <div className="state">
      <Inbox size={28} />
      <p><strong>{title}</strong></p>
      {text && <p className="muted">{text}</p>}
      {action}
    </div>
  )
}

export function StatusBadge({ status }) {
  const full = status === 'FULL'
  return <span className={`badge ${full ? 'full' : 'open'}`}>{full ? 'Full' : 'Open'}</span>
}

export function Stat({ icon: Icon, label, value, hint, tone }) {
  return (
    <div className={`stat ${tone || ''}`}>
      <div className="stat-icon"><Icon size={20} /></div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        {hint && <div className="stat-hint">{hint}</div>}
      </div>
    </div>
  )
}

export function MemberBar({ current, max }) {
  const pct = Math.min(100, Math.round((current / Math.max(1, max)) * 100))
  return (
    <div className="bar" role="progressbar" aria-valuenow={current} aria-valuemax={max} aria-label="Members joined">
      <span style={{ width: pct + '%' }} />
    </div>
  )
}

export function Notice({ children }) {
  return <div className="notice">{children}</div>
}
