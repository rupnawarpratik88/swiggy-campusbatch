
import { useState } from 'react'
import { Search, Utensils } from 'lucide-react'

const API = 'http://127.0.0.1:8000'

export default function Restaurants() {
  const [query, setQuery] = useState('')
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  async function searchRestaurants(e) {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setError('')
    setSearched(true)
    setRestaurants([])

    try {
      const response = await fetch(
        `${API}/restaurants/search?query=${encodeURIComponent(query)}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Restaurant search failed.')
      }

      setRestaurants(
        Array.isArray(data.restaurants)
          ? data.restaurants
          : Array.isArray(data)
            ? data
            : []
      )
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <header style={{ marginBottom: 24 }}>
        <h1>Discover Restaurants</h1>
        <p>Find restaurants through Swiggy MCP for your hostel group orders.</p>
      </header>

      <form
        onSubmit={searchRestaurants}
        style={{ display: 'flex', gap: 10, marginBottom: 24 }}
      >
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search biryani, pizza, burgers..."
          style={{
            flex: 1,
            minWidth: 0,
            padding: 14,
            borderRadius: 10,
            border: '1px solid #ddd',
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 20px',
            border: 0,
            borderRadius: 10,
            cursor: 'pointer',
          }}
        >
          <Search size={17} /> {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {loading && <p>Searching Swiggy restaurants...</p>}

      {error && (
        <p style={{ color: '#c0392b' }}>{error}</p>
      )}

      {!loading && searched && !error && restaurants.length === 0 && (
        <p>No restaurants returned. Try another search.</p>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: 16,
      }}>
        {restaurants.map((restaurant, index) => (
          <article
            key={restaurant.id || restaurant.restaurantId || index}
            style={{
              padding: 18,
              border: '1px solid #e5e5e5',
              borderRadius: 14,
            }}
          >
            <Utensils size={24} />
            <h3>
              {restaurant.name || restaurant.restaurantName || 'Restaurant'}
            </h3>
            {restaurant.rating && <p>Rating: {restaurant.rating}</p>}
            {restaurant.deliveryTime && (
              <p>Delivery: {restaurant.deliveryTime}</p>
            )}
            {restaurant.status && <p>Status: {restaurant.status}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}
