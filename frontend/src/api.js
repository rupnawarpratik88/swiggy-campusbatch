// Only endpoints that exist in the supplied FastAPI source are used here.
const BASE = '/api'

async function request(path, options = {}) {
  let res
  try {
    res = await fetch(BASE + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Cannot reach the backend. Start FastAPI on http://127.0.0.1:8000.')
  }
  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch { /* non-JSON body */ }
  if (!res.ok) {
    let detail = data?.detail
    if (Array.isArray(detail)) detail = detail.map((d) => `${d.loc?.slice(1).join('.')}: ${d.msg}`).join('; ')
    throw new Error(detail || `Request failed (HTTP ${res.status}). Check the backend logs.`)
  }
  return data
}

export const api = {
  listBatches: () => request('/batches'),                                   // GET /batches
  getBatch: (id) => request(`/batches/${id}`),                              // GET /batches/{id}
  createBatch: (body) => request('/batches', { method: 'POST', body: JSON.stringify(body) }),
  joinBatch: (id) => request(`/batches/${id}/join`, { method: 'POST' }),    // POST /batches/{id}/join
  addItem: (id, body) => request(`/batches/${id}/items`, { method: 'POST', body: JSON.stringify(body) }),
  getCart: (id) => request(`/batches/${id}/cart`),                          // GET /batches/{id}/cart
}
