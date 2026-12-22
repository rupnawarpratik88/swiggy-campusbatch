
const BASE = 'https://campusbatch-api.onrender.com'

async function request(path, options = {}) {
  let res

  try {
    res = await fetch(BASE + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Cannot reach CampusBatch backend. Please try again.')
  }

  const text = await res.text()
  let data = null

  try {
    data = text ? JSON.parse(text) : null
  } catch {}

  if (!res.ok) {
    let detail = data?.detail

    if (Array.isArray(detail)) {
      detail = detail.map(
        (d) => `${d.loc?.slice(1).join('.')}: ${d.msg}`
      ).join('; ')
    }

    throw new Error(
      detail || `Request failed (HTTP ${res.status}).`
    )
  }

  return data
}

export const api = {
  listBatches: () => request('/batches'),
  getBatch: (id) => request(`/batches/${id}`),
  createBatch: (body) => request('/batches', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  joinBatch: (id) => request(`/batches/${id}/join`, {
    method: 'POST',
  }),
  addItem: (id, body) => request(`/batches/${id}/items`, {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  getCart: (id) => request(`/batches/${id}/cart`),
}
