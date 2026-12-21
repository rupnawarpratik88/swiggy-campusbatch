import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from './api.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }

export function AppProvider({ children }) {
  const [batches, setBatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [studentName, setStudentName] = useState(() => load('cb.student', ''))
  const [selectedBatchId, setSelectedBatchId] = useState(() => load('cb.batch', ''))
  const [cart, setCart] = useState(() => load('cb.cart', [])) // [{id,name,price,qty}] — local until submitted

  useEffect(() => localStorage.setItem('cb.student', JSON.stringify(studentName)), [studentName])
  useEffect(() => localStorage.setItem('cb.batch', JSON.stringify(selectedBatchId)), [selectedBatchId])
  useEffect(() => localStorage.setItem('cb.cart', JSON.stringify(cart)), [cart])

  const refresh = useCallback(async () => {
    setLoading(true); setError('')
    try { setBatches(await api.listBatches()) }
    catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])

  const addToCart = (m) => setCart((c) => c.some((i) => i.id === m.id)
    ? c.map((i) => i.id === m.id ? { ...i, qty: Math.min(50, i.qty + 1) } : i)
    : [...c, { id: m.id, name: m.name, price: m.price, qty: 1 }])
  const setQty = (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty: Math.min(50, qty) } : i))
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))

  const value = useMemo(() => ({
    batches, loading, error, refresh, studentName, setStudentName,
    selectedBatchId, setSelectedBatchId, cart, setCart, addToCart, setQty, removeFromCart,
  }), [batches, loading, error, refresh, studentName, selectedBatchId, cart])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
