import { useState } from 'react'
import type { Item, ColorVariant } from '../types/item'

interface Props {
  item: Item
  onColorChange?: (color: ColorVariant) => void
}

export default function PriceBlock({ item, onColorChange }: Props) {
  const { price, original_price, discount_pct, currency, installments, condition, sold_count, rating, review_count } = item
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(item.colors[0])

  function handleColorSelect(color: ColorVariant) {
    setSelectedColor(color)
    onColorChange?.(color)
  }

  return (
    <div>
      {/* Condition + sold count */}
      <p className="text-sm text-gray-500 mb-0.5">
        {condition === 'new' ? 'New' : 'Used'} | +{sold_count} sold
      </p>

      {/* Badge */}
      {item.badge && (
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            {item.badge}
          </span>
          {item.badge_rank && (
            <span className="text-sm text-gray-500">{item.badge_rank}</span>
          )}
        </div>
      )}

      {/* Title */}
      <h1 className="text-xl font-normal text-gray-800 leading-snug mb-2">{item.title}</h1>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-3">
        <span className="text-sm text-gray-700">{rating}</span>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-blue-500' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-sm text-gray-400">({review_count})</span>
      </div>

      {/* Original price + discount */}
      <div className="flex items-baseline gap-2 mb-0.5">
        <span className="text-gray-400 line-through text-sm">
          US$ {original_price.toLocaleString()}
        </span>
      </div>

      {/* Current price */}
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-[32px] font-light text-gray-900">
          US$ {price.toLocaleString()}
        </span>
        <span className="text-base text-green-600 font-normal">{discount_pct}% OFF</span>
      </div>

      {/* Installments */}
      {installments.interest_free && (
        <p className="text-sm text-gray-700 mb-1">
          in <span className="text-green-600 font-medium">{installments.count} installments of $ {(installments.amount * 4.36).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} interest-free</span>
        </p>
      )}

      {/* OCA promo */}
      <p className="text-sm text-green-600 mb-2">10% OFF OCA Blue Visa</p>

      {/* Payment methods link */}
      <p className="text-sm text-blue-500 hover:text-blue-600 cursor-pointer mb-4">
        View payment methods and promotions
      </p>

      {/* Color picker */}
      {item.colors.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-800 mb-2">
            Color: <span className="font-medium">{selectedColor.name}</span>
          </p>
          <div className="flex gap-2">
            {item.colors.map((c) => (
              <button
                key={c.name}
                title={c.name}
                onClick={() => handleColorSelect(c)}
                className={`w-8 h-8 rounded border-2 p-0.5 transition-all ${
                  c.name === selectedColor.name
                    ? 'border-blue-500 scale-110 shadow-md'
                    : 'border-gray-300 hover:border-gray-500'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Highlights */}
      <div className="mb-3">
        <p className="text-sm text-gray-800 font-medium mb-1">What you need to know about this product</p>
        <ul className="space-y-1">
          {item.highlights.map((h, i) => (
            <li key={i} className="text-sm text-gray-700 flex items-start gap-1.5">
              <span className="text-gray-400 mt-0.5">•</span>
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* See specs link */}
      <p className="text-sm text-blue-500 hover:text-blue-600 cursor-pointer mb-4">
        View specs
      </p>

      {/* Purchase options */}
      <div className="border-t border-gray-200 pt-3">
        <p className="text-sm text-gray-700 mb-1">Purchase options:</p>
        <p className="text-sm text-blue-500 hover:text-blue-600 cursor-pointer">
          3 new products from US$ {price}
        </p>
      </div>
    </div>
  )
}
