import { useNavigate, useParams, Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { getCaseStudy } from '../config/cases'
import { useLanguage } from '../contexts/LanguageContext'
import { RotateCw, ZoomIn, X } from 'lucide-react'
import PageMeta from '../components/seo/PageMeta'

const CaseDetailPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { t } = useLanguage()

  // Get case study from configuration
  const caseId = parseInt(id || '0')
  const caseStudy = Number.isFinite(caseId) ? getCaseStudy(caseId) : undefined

  // 404: case study does not exist
  if (!caseStudy) {
    return (
      <div className="min-h-screen py-20">
        <PageMeta page="not-found" noindex />
        <div className="container-custom text-center py-20">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-4">Case Study Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The case study you are looking for does not exist.
          </p>
          <Link
            to="/cases"
            className="px-6 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors"
          >
            {t.caseDetail?.backToCases || 'Back to Cases'}
          </Link>
        </div>
      </div>
    )
  }

  const images = caseStudy.galleryImages || []
  const caseName = t.cases.items[caseId - 1]?.name || caseStudy.name
  const caseResult = t.cases.items[caseId - 1]?.result || caseStudy.result

  // Image viewer state
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [imageRotation, setImageRotation] = useState<{[key: string]: number}>({})
  const [imageScale, setImageScale] = useState<{[key: string]: number}>({})
  const modalRef = useRef<HTMLDivElement>(null)

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null)
        setImageScale({})
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  // Handle image rotation
  const handleRotate = (imgSrc: string) => {
    setImageRotation(prev => ({
      ...prev,
      [imgSrc]: ((prev[imgSrc] || 0) + 90) % 360
    }))
  }

  // Handle image zoom with mouse wheel
  const handleWheel = (e: React.WheelEvent, imgSrc: string) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    setImageScale(prev => {
      const currentScale = prev[imgSrc] || 1
      const newScale = Math.max(0.5, Math.min(5, currentScale + delta))
      return {
        ...prev,
        [imgSrc]: newScale
      }
    })
  }

  // Handle double click to open modal
  const handleDoubleClick = (imgSrc: string) => {
    setSelectedImage(imgSrc)
    setImageScale(prev => ({
      ...prev,
      [imgSrc]: prev[imgSrc] || 1
    }))
  }

  // Close modal
  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <div className="min-h-screen py-20">
      <PageMeta
        page="cases"
        title={`${caseName} | Application Reference | Huihuan International`}
        description={`${caseName}: ${caseResult}. Application reference from the Ma Steel 2026 catalogue, not a project supplied by Huihuan.`}
        canonicalPath={`/cases/${caseId}`}
        image={`https://fixr2026.com${images[0]}`}
      />
      <div className="container-custom">
        <button
          onClick={() => navigate('/cases')}
          className="mb-8 text-wood hover:text-wood-light"
        >
          ← {t.caseDetail?.backToCases || 'Back to Cases'}
        </button>

        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{caseName}</h1>
          <p className="text-lg text-wood font-medium mb-4">{caseResult}</p>
          <div className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <strong className="block mb-2 text-slate-900 dark:text-white">{t.caseDetail?.projectOverview || 'Reference Project'}</strong>
            {t.caseDetail?.projectOverviewDesc}
          </div>
          
          {/* Image Gallery - Show for all cases with images */}
          {images.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((img, index) => (
                <div 
                  key={index} 
                  className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
                  onDoubleClick={() => handleDoubleClick(img)}
                >
                  <img
                    src={img}
                    alt={`${caseName} - image ${index + 1}`}
                    className="w-full h-auto object-cover transition-transform duration-300"
                    style={{ transform: `rotate(${imageRotation[img] || 0}deg)` }}
                    loading="lazy"
                  />
                  
                  {/* Hover overlay with controls */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRotate(img)
                      }}
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDoubleClick(img)
                      }}
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-5 h-5 text-gray-700" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No images available for this case study yet.</p>
            </div>
          )}

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[t.caseDetail?.result1, t.caseDetail?.result2, t.caseDetail?.result3].map((text, index) => (
              <div key={index} className="rounded-lg bg-white p-5 text-sm text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300">
                {text}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button onClick={() => navigate('/contact')} className="btn-primary">
              {t.caseDetail?.startProject || 'Discuss Your Project'}
            </button>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            ref={modalRef}
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Rotate button */}
            <button
              onClick={() => handleRotate(selectedImage)}
              className="absolute top-4 left-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              title="Rotate 90°"
            >
              <RotateCw className="w-6 h-6 text-white" />
            </button>

            {/* Image with zoom and rotation */}
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-[85vh] object-contain transition-transform duration-200"
              style={{ 
                transform: `rotate(${imageRotation[selectedImage] || 0}deg) scale(${imageScale[selectedImage] || 1})`,
                cursor: 'zoom-in'
              }}
              onWheel={(e) => handleWheel(e, selectedImage)}
              onDoubleClick={closeModal}
            />

            {/* Zoom level indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm">
              {Math.round((imageScale[selectedImage] || 1) * 100)}%
              {' • '}Scroll to zoom, ESC to close
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CaseDetailPage
