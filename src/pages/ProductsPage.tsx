import { useNavigate } from 'react-router-dom'
import { Download } from 'lucide-react'
import ProductsSection from '../components/sections/ProductsSection'
import { useLanguage } from '../contexts/LanguageContext'
import SchemaMarkup from '../components/SchemaMarkup'
import PageMeta from '../components/seo/PageMeta'

// Full catalog PDF (served as a static asset from /public/downloads)
const CATALOG_URL = '/downloads/Ma-Steel-Architectural-Prepainted-Steel-2026.pdf'
const CATALOG_FILENAME = 'Ma-Steel-Architectural-Prepainted-Steel-2026.pdf'

const catalogLabels: Record<string, string> = {
  en: 'Download Full Catalog (PDF)',
  zh: '下载完整产品目录 (PDF)',
  es: 'Descargar catálogo completo (PDF)',
  fr: 'Télécharger le catalogue complet (PDF)',
  de: 'Vollständigen Katalog herunterladen (PDF)',
  ja: '完全版カタログをダウンロード (PDF)',
  ko: '전체 카탈로그 다운로드 (PDF)',
  ar: 'تحميل الكتالوج الكامل (PDF)',
  pt: 'Baixar catálogo completo (PDF)',
  ru: 'Скачать полный каталог (PDF)'
}

const ProductsPage = () => {
  const navigate = useNavigate()
  const { t, language } = useLanguage()

  return (
    <div className="min-h-screen">
      <PageMeta page="products" />
      {/* Schema Markup for Products */}
      <SchemaMarkup type="organization" />
      <SchemaMarkup type="website" />
      
      {/* Page Header */}
      <div className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.productsPage.title}</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            {t.productsPage.subtitle}
          </p>
          <a
            href={CATALOG_URL}
            download={CATALOG_FILENAME}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors"
          >
            <Download className="w-5 h-5" />
            {catalogLabels[language] || catalogLabels.en}
          </a>
        </div>
      </div>

      {/* Products Section */}
      <ProductsSection />

      {/* CTA */}
      <div className="py-20 bg-secondary">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">{t.productsPage.customSolutionTitle}</h2>
          <p className="text-muted-foreground mb-8">
            {t.productsPage.customSolutionSubtitle}
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-3 bg-wood text-white rounded-md font-medium hover:bg-wood-light transition-colors"
          >
            {t.productsPage.getInTouch}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage
