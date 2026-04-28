import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ItemSummary } from '../types/item'
import { fetchItems } from '../api/items'

export default function Home() {
  const [items, setItems] = useState<ItemSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-light text-gray-900 mb-6">Products</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/items/${item.id}`}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-40 object-contain mb-3"
            />
            <p className="text-sm text-gray-700 line-clamp-2 mb-2">{item.title}</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg font-medium text-gray-900">
                {item.currency} {item.price.toLocaleString()}
              </span>
              {item.discount_pct > 0 && (
                <span className="text-xs text-green-600">{item.discount_pct}% OFF</span>
              )}
            </div>
            {item.installments.interest_free && (
              <p className="text-xs text-green-600">
                in {item.installments.count}x interest-free
              </p>
            )}
            {item.shipping.free && (
              <p className="text-xs text-green-600 mt-1">Free shipping</p>
            )}
            <div className="flex items-center gap-1 mt-2">
              <span className="text-xs text-yellow-500">★</span>
              <span className="text-xs text-gray-500">{item.rating.toFixed(1)}</span>
              <span className="text-xs text-gray-400">({item.review_count})</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
