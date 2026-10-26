import { Link } from 'react-router-dom'
import PageMeta from '../components/seo/PageMeta'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-stone-50 pt-32 pb-16 flex items-center justify-center">
      <PageMeta page="not-found" noindex />
      <div className="text-center px-4">
        <h1 className="text-8xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-charcoal mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you are looking for does not exist. It may have been moved or deleted.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors"
          >
            Go Home
          </Link>
          <Link
            to="/products"
            className="px-6 py-3 border-2 border-wood text-wood rounded-md font-medium hover:bg-wood hover:text-white transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
