import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Minus, Plus, Send, Trash2 } from 'lucide-react'
import { api } from '../api.js'
import { MENU, inr } from '../data/menu.js'
import { useApp } from '../AppContext.jsx'
import { Empty, Notice, PageHeader } from '../components/ui.jsx'
import BatchPicker from '../components/BatchPicker.jsx'

export default function MyCart() {
  const nav = useNavigate()
  const { cart, setCart, addToCart, setQty, removeFromCart, studentName, setStudentName, selectedBatchId, refresh } = useApp()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const submit = async () => {
    setErr('')
    if (studentName.trim().length < 2) return setErr('Enter your name (at least 2 characters).')
    if (!selectedBatchId) return setErr('Select a batch first.')
    setBusy(true)
    const remaining = [...cart]
    try {
      for (const item of cart) {
        await api.addItem(selectedBatchId, { student_name: studentName.trim(), item_name: item.name, quantity: item.qty, unit_price: item.price })
        remaining.shift()
      }
      setCart([]); await refresh(); nav('/group-cart')
    } catch (e) {
      setCart(remaining) // keep only items that were not saved
      setErr(`${e.message} ${remaining.length < cart.length ? 'Items already sent were removed from your cart.' : ''}`)
    } finally { setBusy(false) }
  }

  return (
    <>
      <PageHeader title="My cart" subtitle="Choose food, then send it to your batch." />
      <Notice>Demo menu: the backend has no menu endpoint, so items and prices are illustrative.</Notice>
      <div className="split">
        <section>
          <h2>Menu</h2>
          <div className="menu">
            {MENU.map((m) => (
              <div key={m.id} className="card menu-item">
                <div className="emoji" aria-hidden>{m.emoji}</div>
                <div className="grow"><strong>{m.name}</strong><div className="muted small">{m.tag} · {inr(m.price)}</div></div>
                <button className="btn soft icon" onClick={() => addToCart(m)} aria-label={`Add ${m.name}`}><Plus size={18} /></button>
              </div>
            ))}
          </div>
        </section>
        <aside className="card cart-panel">
          <h2>Your order</h2>
          <label className="field"><span>Your name</span>
            <input value={studentName} onChange={(e) => setStudentName(e.target.value)} maxLength={100} placeholder="e.g. Chikku" /></label>
          <BatchPicker />
          {cart.length === 0 ? <Empty title="Cart is empty" text="Add items from the menu." /> : (
            <ul className="lines">
              {cart.map((i) => (
                <li key={i.id}>
                  <div className="grow"><strong>{i.name}</strong><div className="muted small">{inr(i.price)} each</div></div>
                  <div className="qty">
                    <button className="btn ghost icon" onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease"><Minus size={14} /></button>
                    <span>{i.qty}</span>
                    <button className="btn ghost icon" onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase"><Plus size={14} /></button>
                  </div>
                  <button className="btn ghost icon danger" onClick={() => removeFromCart(i.id)} aria-label={`Remove ${i.name}`}><Trash2 size={16} /></button>
                </li>
              ))}
            </ul>
          )}
          <div className="row between total"><span>Total</span><strong>{inr(total)}</strong></div>
          {err && <p className="form-error" role="alert">{err}</p>}
          <button className="btn primary block" disabled={busy || cart.length === 0} onClick={submit}>
            {busy ? <Loader2 className="spin" size={16} /> : <Send size={16} />} Add to batch
          </button>
        </aside>
      </div>
    </>
  )
}
