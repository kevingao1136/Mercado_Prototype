import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ItemSummary } from '../types/item'

interface Props {
  items: ItemSummary[]
  brand: string
}

export default function BrandProducts({ items, brand }: Props) {
  const [startIdx, setStartIdx] = useState(0)
  const visible = 3
  const canPrev = startIdx > 0
  const canNext = startIdx + visible < items.length

  return (
    <div>
      <h2 className="text-lg font-normal text-gray-900 mb-4">{brand} products</h2>

      <div className="relative">
        {canPrev && (
          <button
            onClick={() => setStartIdx(Math.max(0, startIdx - 1))}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:bg-gray-50"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div className="grid grid-cols-3 gap-4 overflow-hidden">
          {items.slice(startIdx, startIdx + visible).map((item) => (
            <Link
              key={item.id}
              to={`/items/${item.id}`}
              className="min-w-0 flex items-center gap-3 border border-gray-200 rounded-lg p-3 bg-white hover:shadow-md transition-shadow"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-16 h-16 object-contain flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs text-gray-600 line-clamp-2 mb-1">{item.title}</p>
                {item.original_price > item.price && (
                  <p className="text-xs text-gray-400 line-through">
                    US$ {item.original_price.toLocaleString()}
                  </p>
                )}
                <div className="flex items-baseline gap-1">
                  <p className="text-base font-light text-gray-900">
                    US$ {item.price.toLocaleString()}
                  </p>
                  {item.discount_pct > 0 && (
                    <span className="text-xs text-green-600">{item.discount_pct}% OFF</span>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  {item.installments.count} installments of $ {(item.installments.amount * 4.36).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} interest-free
                </p>
                {item.shipping.free && (
                  <p className="text-xs text-green-600 font-medium">Free shipping</p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {canNext && (
          <button
            onClick={() => setStartIdx(startIdx + 1)}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:bg-gray-50"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      <p className="text-sm text-blue-500 cursor-pointer hover:text-blue-600 mt-3">
        See more {brand} products
      </p>
    </div>
  )
}
