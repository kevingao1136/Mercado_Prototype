import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import ItemDetail from './pages/ItemDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <header className="bg-[#fff159] px-6 py-2 flex items-center gap-4 shadow-sm">
        <Link to="/items/MLA1" className="text-lg font-bold text-gray-800 hover:opacity-80">
          MercadoLibreDemo
        </Link>
        <div className="flex-1 max-w-xl flex">
          <input
            type="text"
            placeholder="Search products, brands and more..."
            className="flex-1 bg-white rounded-l-sm border border-r-0 border-gray-200 px-4 py-2 text-sm text-gray-700 outline-none focus:border-gray-400"
          />
          <button
            type="button"
            className="bg-[#e6e6e6] hover:bg-[#d9d9d9] border border-gray-200 rounded-r-sm px-3 flex items-center justify-center transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </header>
      <main className="min-h-screen bg-[#ebebeb]">
        <Routes>
          <Route path="/" element={<Navigate to="/items/MLA1" replace />} />
          <Route path="/items/:id" element={<ItemDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
