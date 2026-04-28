import type { Seller } from '../types/item'

interface Props {
  seller: Seller
  brand: string
}

export default function SellerInfo({ seller, brand }: Props) {
  const ratingMap: Record<string, number> = { poor: 1, fair: 2, neutral: 3, good: 4, excellent: 5 }
  const ratingStars = ratingMap[seller.rating] ?? 3
  const storeImage = `/images/sellers/${brand}.png`

  return (
    <div>
      {/* Official store image */}
      <div className="rounded-lg h-20 overflow-hidden mb-3">
        <img src={storeImage} alt={`${brand} Official Store`} className="w-full h-full object-cover" />
      </div>

      {/* Store name + verified */}
      <div className="mb-1">
        <span className="font-medium text-gray-900">{seller.name.replace('Official Store ', '').replace(' Official Store', '')}</span>
      </div>
      {seller.is_official && (
        <div className="flex items-center gap-1 mb-1">
          <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm text-gray-500">Official MercadoLibre store</span>
        </div>
      )}

      {/* Product count */}
      <p className="text-sm text-gray-500 mb-3">+50 Products</p>

      {/* Seller reputation */}
      <div className="mb-3">
        <p className="text-xs text-gray-500 mb-1">Seller reputation</p>
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`w-4 h-4 ${star <= ratingStars ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-gray-600">{ratingStars}.0</span>
          <span className="text-sm text-gray-400">({seller.sales.toLocaleString()} ratings)</span>
        </div>
      </div>

      {/* Seller metrics */}
      <div className="flex justify-between border-t border-gray-200 pt-3 mb-3">
        <div className="text-center flex-1">
          <p className="text-sm font-medium text-gray-700">+{seller.sales >= 1000 ? Math.floor(seller.sales / 1000) + 'k' : seller.sales}</p>
          <div className="flex justify-center mb-0.5">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <p className="text-xs text-gray-500">Completed sales</p>
        </div>
        <div className="text-center flex-1">
          <div className="flex justify-center mb-0.5">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-xs text-gray-500">Great customer service</p>
        </div>
        <div className="text-center flex-1">
          <div className="flex justify-center mb-0.5">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-xs text-gray-500">Delivers on time</p>
        </div>
      </div>

      {/* Go to store button */}
      <button className="w-full text-center text-sm text-blue-500 border border-blue-500 rounded-md py-2 hover:bg-blue-50 transition-colors">
        Go to official store
      </button>
    </div>
  )
}
