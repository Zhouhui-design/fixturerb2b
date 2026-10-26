import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, useParams } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { LanguageProvider, useLanguage } from './contexts/LanguageContext'
import LanguageSwitcher from './components/LanguageSwitcher'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CasesPage from './pages/CasesPage'
import CaseDetailPage from './pages/CaseDetailPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin'
import MyInquiriesPage from './pages/MyInquiriesPage'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import TermsPage from './pages/TermsPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFoundPage from './pages/NotFoundPage'
import ChatWidget from './components/ChatWidget'
import SalesmartlyChat from './components/SalesmartlyChat'
import TidioChat from './components/TidioChat'
import WhatsAppCallback from './components/WhatsAppCallback'
import TrustBanner from './components/sections/TrustBanner'
import MobileBottomNav from './components/MobileBottomNav'
import GA4Tracker from './components/analytics/GA4Tracker'
import { initAutoTracking } from './utils/yandexMetrica'

function AppContent({ isAuthenticated, handleLogin }: { isAuthenticated: boolean; handleLogin: () => void }) {
  const [showBanner, setShowBanner] = useState(true)
  const location = useLocation()
  const params = useParams()
  const { language, setLanguage } = useLanguage()

  // Set language based on URL prefix (e.g., /ru/ sets language to Russian)
  useEffect(() => {
    const pathParts = location.pathname.split('/').filter(Boolean)
    if (pathParts.length > 0) {
      const firstPart = pathParts[0]
      const supportedLanguages = ['en', 'zh', 'es', 'fr', 'de', 'ja', 'ko', 'ar', 'pt', 'ru']
      if (supportedLanguages.includes(firstPart) && firstPart !== language) {
        setLanguage(firstPart as any)
        console.log(`[i18n] Language set from URL: ${firstPart}`)
      }
    }
  }, [location.pathname, setLanguage, language])

  // Yandex Metrica SPA route tracking
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).ym) {
      (window as any).ym(109217630, 'hit', location.pathname + location.search)
    }
  }, [location])

  // Initialize Yandex Metrica auto-tracking
  useEffect(() => {
    initAutoTracking()
    console.log('[Yandex Metrica] Auto-tracking initialized')
  }, [])

  useEffect(() => {
    const bannerClosed = localStorage.getItem('bannerClosed')
    if (bannerClosed === 'true') {
      setShowBanner(false)
    }
  }, [])

  const handleCloseBanner = () => {
    setShowBanner(false)
    localStorage.setItem('bannerClosed', 'true')
  }

  // Check authentication on mount
  useEffect(() => {
    const authenticated = sessionStorage.getItem('admin_authenticated')
    if (authenticated === 'true') {
      // Already handled in App component
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <GA4Tracker />
      {showBanner && <TrustBanner onClose={handleCloseBanner} />}
      <Navbar />
      <main className="pt-0">
        <Routes>
          {/* Main routes */}
          <Route path="/" element={<CasesPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/:id" element={<CaseDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/my-inquiries" element={<MyInquiriesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          
          {/* Russian language routes */}
          <Route path="/ru" element={<CasesPage />} />
          <Route path="/ru/home" element={<HomePage />} />
          <Route path="/ru/products" element={<ProductsPage />} />
          <Route path="/ru/products/:id" element={<ProductDetailPage />} />
          <Route path="/ru/cases" element={<CasesPage />} />
          <Route path="/ru/cases/:id" element={<CaseDetailPage />} />
          <Route path="/ru/services" element={<ServicesPage />} />
          <Route path="/ru/about" element={<AboutPage />} />
          <Route path="/ru/contact" element={<ContactPage />} />
          <Route path="/ru/blog" element={<BlogPage />} />
          <Route path="/ru/blog/:id" element={<BlogDetailPage />} />
          {/* Admin routes with authentication */}
          <Route 
            path="/admin" 
            element={
              isAuthenticated ? (
                <AdminDashboard />
              ) : (
                <AdminLogin onLogin={handleLogin} />
              )
            } 
          />
          {/* Catch-all 404 route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav />
      {/* Live Chat Widget - Temporarily Hidden */}
      {/* <ChatWidget /> */}
      {/* SaleSmartly Chat - Already registered */}
      <SalesmartlyChat projectId={import.meta.env.VITE_SALESMARTLY_PROJECT_ID || ''} />
      {/* Tidio -备用选项，暂时注释 */}
      {/* <TidioChat publicKey={import.meta.env.VITE_TIDIO_PUBLIC_KEY || ''} /> */}
      {/* WhatsApp Callback Request - 备用选项 */}
      {/* <WhatsAppCallback /> */}
    </div>
  )
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check authentication on mount
  useEffect(() => {
    const authenticated = sessionStorage.getItem('admin_authenticated')
    if (authenticated === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  return (
    <>
      <LanguageSwitcher />
      <HelmetProvider>
        <Router>
          <LanguageProvider>
            <AppContent isAuthenticated={isAuthenticated} handleLogin={handleLogin} />
          </LanguageProvider>
        </Router>
      </HelmetProvider>
    </>
  )
}

export default App
