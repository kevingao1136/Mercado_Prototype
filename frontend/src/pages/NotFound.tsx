import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <p className="text-6xl font-light text-gray-300">404</p>
      <p className="text-gray-500">Page not found</p>
      <Link to="/" className="text-blue-500 hover:underline text-sm">
        Back to home
      </Link>
    </div>
  )
}
