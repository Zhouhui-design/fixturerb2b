import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import QuoteRequest from '../components/QuoteRequest'
import SchemaMarkup from '../components/SchemaMarkup'
import { getProductGallery, productImages } from '../config/products'
import PageMeta from '../components/seo/PageMeta'

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [showQuoteModal, setShowQuoteModal] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Get product info
  const productIndex = parseInt(id || '1') - 1
  const product = t.products.items[productIndex]

  // 404: product ID out of range or not configured
  const productIdNum = parseInt(id || '0')
  const isValidProduct =
    Number.isFinite(productIdNum) &&
    productIdNum >= 1 &&
    productIdNum <= t.products.items.length &&
    Boolean(product) &&
    Boolean(productImages[productIdNum])

  if (!isValidProduct) {
    return (
      <div className="min-h-screen py-20">
        <PageMeta page="not-found" noindex />
        <div className="container-custom text-center py-20">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-4">Product Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The product you are looking for does not exist.
          </p>
          <Link
            to="/products"
            className="px-6 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors"
          >
            {t.productDetail.backToProducts}
          </Link>
        </div>
      </div>
    )
  }

  const productName = product.name
  const productDescription = product.description || t.productDetail.description

  // Get image gallery using configuration
  const productId = productIdNum
  const images = getProductGallery(productId)

  // Product schema data
  const productSchemaData = {
    name: productName,
    description: productDescription,
    image: [`https://fixr2026.com${images[0]}`],
    url: `https://fixr2026.com/products/${id}`,
    currency: 'USD'
  }

  return (
    <div className="min-h-screen py-20">
      <PageMeta page="products" title={`${productName} | Huihuan International`} description={productDescription} canonicalPath={`/products/${productId}`} image={`https://fixr2026.com${images[0]}`} />
      {/* Product Schema Markup */}
      <SchemaMarkup type="product" data={productSchemaData} />
      
      <div className="container-custom">
        <button
          onClick={() => navigate('/products')}
          className="mb-8 text-wood hover:text-wood-light"
        >
          {t.productDetail.backToProducts}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery - Carousel */}
          <div>
            {images.length === 1 ? (
              // Single image for other products
              <img
                src={images[0]}
                alt="Product"
                className="w-full rounded-lg"
              />
            ) : (
              // Carousel for products with multiple images
              <div className="relative">
                {/* Main Image */}
                <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden">
                  <img
                    src={images[currentImageIndex]}
                    alt={`${productName} - View ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain"
                  />
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                  </button>
                  
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-800" />
                  </button>
                </div>
                
                {/* Image Counter */}
                <div className="mt-4 text-center text-sm text-gray-600">
                  {currentImageIndex + 1} / {images.length}
                </div>
                
                {/* Thumbnail Strip */}
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? 'border-wood ring-2 ring-wood/30'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product?.name || 'Product'}</h1>

            <p className="text-muted-foreground mb-6 text-lg">
              {productDescription}
            </p>

            {/* Specifications */}
            <div className="space-y-4 mb-8">
              <div>
                <h3 className="font-semibold mb-2">{t.productDetail.specifications}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {(product?.specs?.split(' / ') || []).map((spec, index) => (
                    <li key={index}>• {spec}</li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="/downloads/Ma-Steel-Architectural-Prepainted-Steel-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 w-full px-8 py-3 border border-wood text-wood rounded-md font-medium hover:bg-wood/5 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              {t.productDetail.downloadSpecs}
            </a>

            <div className="space-y-4">
              <button
                onClick={() => setShowQuoteModal(true)}
                className="w-full px-8 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors flex items-center justify-center space-x-2"
              >
                <span>{t.productDetail.requestQuote}</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <QuoteRequest
          productName={productName}
          productId={id}
          onClose={() => setShowQuoteModal(false)}
        />
      )}
    </div>
  )
}

export default ProductDetailPage
