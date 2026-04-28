import { useState } from 'react'
import type { Item } from '../types/item'

interface Props {
  item: Item
}

export default function BuyBox({ item }: Props) {
  const [qty, setQty] = useState(1)
  const maxQty = item.stock

  return (
    <div>
      {/* Free shipping */}
      <div className="mb-3">
        <div className="flex items-start gap-2">
          <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <p className="text-base text-green-600 font-medium">Free shipping nationwide</p>
            <p className="text-sm text-gray-500">See shipping times and methods.</p>
            <p className="text-sm text-blue-500 cursor-pointer hover:text-blue-600">Calculate delivery date</p>
          </div>
        </div>
      </div>

      {/* Stock */}
      <div className="mb-3">
        <p className="font-medium text-gray-900">Available stock</p>
        <div className="flex items-center gap-2 mt-1">
          <label htmlFor="qty-select" className="text-sm text-gray-700">Quantity:</label>
          <select
            id="qty-select"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="text-sm border border-gray-300 rounded px-2 py-1 bg-white cursor-pointer hover:border-gray-400 focus:outline-none focus:border-blue-500"
          >
            {Array.from({ length: maxQty }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} unit{i > 0 ? 's' : ''}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-400">({item.stock} available)</span>
        </div>
      </div>

      {/* Buy buttons */}
      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-md mb-2 transition-colors text-base">
        Buy now
      </button>
      <button className="w-full bg-blue-100 hover:bg-blue-200 text-blue-600 font-medium py-3 rounded-md mb-4 transition-colors text-base">
        Add to cart
      </button>

      {/* Seller link */}
      <div className="border-t border-gray-200 pt-3 space-y-2">
        <div className="flex items-center gap-1">
          <span className="text-sm text-gray-500">Official store</span>
          <span className="text-sm text-blue-500 font-medium">{item.seller.name.replace('Official Store ', '').replace(' Official Store', '')}</span>
          {item.seller.is_official && (
            <svg className="w-3.5 h-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        <p className="text-sm text-gray-500">+{item.seller.sales >= 1000 ? Math.floor(item.seller.sales / 1000) + 'k' : item.seller.sales} sales</p>
      </div>

      {/* Return policy */}
      <div className="border-t border-gray-200 pt-3 mt-3 space-y-2">
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          <p className="text-sm">
            <span className="text-green-600 font-medium">Free returns.</span>{' '}
            <span className="text-gray-500">You have 30 days from when you receive it.</span>
          </p>
        </div>
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <p className="text-sm">
            <span className="text-green-600 font-medium">Protected Purchase,</span>{' '}
            <span className="text-gray-500">receive the product you expected or we'll refund your money.</span>
          </p>
        </div>
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-gray-500">{item.warranty}</p>
        </div>
      </div>
    </div>
  )
}
