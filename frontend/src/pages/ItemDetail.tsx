import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { Item, ItemSummary, ColorVariant } from '../types/item'
import { fetchItem, fetchRelated, fetchItems } from '../api/items'
import ImageGallery from '../components/ImageGallery'
import PriceBlock from '../components/PriceBlock'
import BuyBox from '../components/BuyBox'
import SellerInfo from '../components/SellerInfo'
import PaymentMethods from '../components/PaymentMethods'
import ProductSpecs from '../components/ProductSpecs'
import RelatedCarousel from '../components/RelatedCarousel'
import BrandProducts from '../components/BrandProducts'
import RelatedSidebar from '../components/RelatedSidebar'

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>()
  const [item, setItem] = useState<Item | null>(null)
  const [related, setRelated] = useState<ItemSummary[]>([])
  const [allItems, setAllItems] = useState<ItemSummary[]>([])
  const [activeImages, setActiveImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    Promise.all([fetchItem(id), fetchRelated(id), fetchItems()])
      .then(([itemData, relatedData, allData]) => {
        setItem(itemData)
        setRelated(relatedData)
        setAllItems(allData)
        setActiveImages(itemData.colors[0]?.images ?? itemData.images)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  function handleColorChange(color: ColorVariant) {
    setActiveImages(color.images)
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>
  if (!item) return null

  function shortTitle(title: string) {
    return title.replace(/\s+(5G|4G|Dual SIM|\d+\/\d+GB|\d+GB|\d+\s*GB).*/i, '').trim()
  }

  const brandItems = related.filter((r) => r.brand === item.brand)
  const sidebarItems = related.slice(0, 4)

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-4">
      {/* Top bar: interest links */}
      <div className="text-xs text-gray-400 mb-2 flex items-center gap-0 overflow-hidden whitespace-nowrap">
        <span className="flex-shrink-0 mr-1">You may also be interested in</span>
        {allItems.map((it, i) => (
          <span key={it.id} className="flex items-center flex-shrink-0">
            {i > 0 && <span className="mx-1 text-gray-300">-</span>}
            <Link
              to={`/items/${it.id}`}
              className="text-gray-600 hover:underline hover:text-gray-800 truncate max-w-[160px]"
              title={it.title}
            >
              {shortTitle(it.title)}
            </Link>
          </span>
        ))}
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-3">
        <nav className="text-sm text-gray-500 flex items-center">
          <Link to="/items/MLA1" className="text-blue-500 hover:text-blue-600 hover:underline">Back to listing</Link>
          <span className="mx-1 text-gray-300">|</span>
          <span className="text-blue-500 hover:text-blue-600 hover:underline cursor-pointer">Cell Phones & Telephony</span>
          <span className="mx-1 text-gray-300">&gt;</span>
          <span className="text-blue-500 hover:text-blue-600 hover:underline cursor-pointer">Cell Phones & Smartphones</span>
          <span className="mx-1 text-gray-300">&gt;</span>
          <span className="text-blue-500 hover:text-blue-600 hover:underline cursor-pointer">{item.brand}</span>
        </nav>
        <div className="text-sm flex items-center gap-3">
          <span className="text-blue-500 hover:text-blue-600 hover:underline cursor-pointer">Sell one like this</span>
          <span className="text-gray-300">|</span>
          <span className="text-blue-500 hover:text-blue-600 hover:underline cursor-pointer">Share</span>
        </div>
      </div>

      {/* ===== TWO-COLUMN LAYOUT inside one white container ===== */}
      <div className="bg-white rounded-lg border border-gray-200 flex gap-0 items-stretch">
        {/* ===== LEFT COLUMN ===== */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Gallery + Product info */}
          <div className="p-6">
            <div className="flex gap-6">
              <div className="w-[520px] flex-shrink-0">
                <ImageGallery images={activeImages} title={item.title} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-3 text-sm">
                  <span className="text-gray-400">Visit the official {item.brand} store</span>
                  {item.seller.is_official && (
                    <svg className="w-3.5 h-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <PriceBlock item={item} onColorChange={handleColorChange} />
              </div>
            </div>
          </div>

          {/* inset divider */}
          <div className="mx-6 border-t border-gray-200" />

          {/* Related carousel */}
          <div className="p-6">
            <RelatedCarousel items={related} title="Related products" />
          </div>

          {/* inset divider */}
          <div className="mx-6 border-t border-gray-200" />

          {/* Brand products */}
          {brandItems.length > 0 && (
            <>
              <div className="p-6">
                <BrandProducts items={brandItems} brand={item.brand} />
              </div>
              <div className="mx-6 border-t border-gray-200" />
            </>
          )}

          {/* Specs */}
          <div className="p-6">
            <ProductSpecs specs={item.specs} />
          </div>

          {/* inset divider */}
          <div className="mx-6 border-t border-gray-200" />

          {/* Description */}
          <div className="p-6">
            <h3 className="text-xl font-normal text-gray-900 mb-4">Description</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{item.description}</p>
          </div>
        </div>

        {/* ===== RIGHT COLUMN ===== */}
        <div className="w-[280px] flex-shrink-0 flex flex-col gap-3 p-4">
          {/* BuyBox */}
          <div className="border border-gray-200 rounded-lg p-4">
            <BuyBox item={item} />
          </div>

          {/* Seller info */}
          <div className="border border-gray-200 rounded-lg p-4">
            <SellerInfo seller={item.seller} brand={item.brand} />
          </div>

          {/* Other purchase options */}
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="font-medium text-gray-900 mb-1">Other purchase options</p>
            <p className="text-sm text-blue-500 cursor-pointer hover:text-blue-600">
              View 3 options from US$ {item.price}
            </p>
          </div>

          {/* Payment methods */}
          <div className="border border-gray-200 rounded-lg p-4">
            <PaymentMethods methods={item.payment_methods} />
          </div>

          {/* Related sidebar */}
          <div className="border border-gray-200 rounded-lg p-4">
            <RelatedSidebar items={sidebarItems} />
          </div>
        </div>
      </div>
    </div>
  )
}
