import { useState, useRef, useCallback, useEffect } from 'react'

interface Props {
  images: string[]
  title: string
}

const LIKED_KEY = 'liked_items'

function getLiked(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(LIKED_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

function setLiked(liked: Set<string>) {
  localStorage.setItem(LIKED_KEY, JSON.stringify([...liked]))
}

export default function ImageGallery({ images, title }: Props) {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const [liked, setLikedState] = useState(() => getLiked().has(title))
  const [popping, setPopping] = useState(false)

  useEffect(() => {
    const all = getLiked()
    if (liked) all.add(title)
    else all.delete(title)
    setLiked(all)
  }, [liked, title])

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setLikedState(prev => !prev)
    setPopping(true)
    setTimeout(() => setPopping(false), 300)
  }
  const containerRef = useRef<HTMLDivElement>(null)

  const displayed = hovered !== null ? hovered : selected
  const canPrev = selected > 0
  const canNext = selected < images.length - 1

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!zoomed || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setOrigin({ x, y })
  }, [zoomed])

  const toggleZoom = (e: React.MouseEvent) => {
    if (!zoomed && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setOrigin({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      })
    }
    setZoomed(!zoomed)
  }

  return (
    <div className="flex gap-2">
      {/* Vertical thumbnail strip */}
      <div className="flex flex-col gap-1.5">
        {images.map((src, i) => (
          <button
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => { setSelected(i); setHovered(null) }}
            className={`w-12 h-12 border rounded p-0.5 transition-colors ${
              i === selected ? 'border-blue-500' : 'border-gray-200 hover:border-gray-400'
            }`}
          >
            <img src={src} alt={`${title} ${i + 1}`} className="w-full h-full object-contain" />
          </button>
        ))}
      </div>
      {/* Main image */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onClick={toggleZoom}
        className={`flex-1 flex items-center justify-center relative overflow-hidden ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
      >
        <img
          src={images[displayed]}
          alt={title}
          onClick={toggleZoom}
          style={zoomed ? { transformOrigin: `${origin.x}% ${origin.y}%`, cursor: 'zoom-out' } : { cursor: 'zoom-in' }}
          className={`max-w-full object-contain transition-transform duration-300 ${
            zoomed ? 'scale-[2.5]' : 'max-h-[450px]'
          }`}
        />

        {/* Magnifying glass icon */}
        <button
          onClick={toggleZoom}
          className="absolute bottom-3 right-3 w-8 h-8 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:bg-gray-50 z-10"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {zoomed ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM13.5 10.5h-6" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m-3-3h6" />
            )}
          </svg>
        </button>

        {/* Left arrow */}
        {canPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); setSelected(selected - 1); setZoomed(false) }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:bg-gray-50"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Right arrow */}
        {canNext && (
          <button
            onClick={(e) => { e.stopPropagation(); setSelected(selected + 1); setZoomed(false) }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:bg-gray-50"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Heart/favorite icon */}
        <button
          onClick={toggleLike}
          className={`absolute top-2 right-2 z-10 transition-transform duration-150 ${popping ? 'scale-125' : 'scale-100'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#3b82f6" className="w-6 h-6"
            fill={liked ? '#3b82f6' : 'none'}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
