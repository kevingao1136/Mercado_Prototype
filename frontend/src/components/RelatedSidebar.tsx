import { Link } from 'react-router-dom'
import type { ItemSummary } from '../types/item'

interface Props {
  items: ItemSummary[]
}

export default function RelatedSidebar({ items }: Props) {
  return (
    <div>
      <h3 className="font-medium text-gray-900 mb-1">Related products</h3>
      <p className="text-xs text-gray-400 mb-3">Sponsored</p>
      <div className="space-y-4">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/items/${item.id}`}
            className="flex gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-14 h-14 object-contain flex-shrink-0"
            />
            <div className="min-w-0">
              {item.original_price > item.price && (
                <p className="text-xs text-gray-400 line-through">
                  US$ {item.original_price.toLocaleString()}
                </p>
              )}
              <div className="flex items-baseline gap-1">
                <p className="text-sm font-medium text-gray-900">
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
              <p className="text-xs text-gray-600 line-clamp-2 mt-0.5">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
