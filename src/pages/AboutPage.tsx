import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { RotateCw, X, Compass, Factory, Handshake, ShieldCheck, Ship, Linkedin, Mail, MessageCircle, Send, Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import PageMeta from '../components/seo/PageMeta'

const AboutPage = () => {
  const { t, language } = useLanguage()
  const a = t.aboutPage

  // Dynamic title and meta tags based on language
  const pageTitle = language === 'ru'
    ? 'О нас - Huihuan International | Глобальный сорсинг и подбор поставщиков в Китае'
    : language === 'zh'
    ? '关于我们 - 绘寰国际 | 一站式全球采购与供应链匹配'
    : language === 'es'
    ? 'Sobre Nosotros - Huihuan International | Abastecimiento Global y Cadena de Suministro'
    : language === 'fr'
    ? 'À Propos - Huihuan International | Sourcing Mondial et Chaîne d’Approvisionnement'
    : language === 'de'
    ? 'Über Uns - Huihuan International | Global Sourcing und Lieferkettenvermittlung'
    : language === 'ja'
    ? '会社概要 - Huihuan International | グローバルソーシング・サプライチェーンマッチング'
    : language === 'ko'
    ? '회사 소개 - Huihuan International | 글로벌 소싱 및 공급망 매칭'
    : language === 'ar'
    ? 'من نحن - Huihuan International | التوريد العالمي وإدارة سلاسل الإمداد'
    : language === 'pt'
    ? 'Sobre Nós - Huihuan International | Sourcing Global e Cadeia de Suprimentos'
    : 'About Us - Huihuan International | One-Stop Global Sourcing & Supply Chain Matching'

  const pageDescription = language === 'ru'
    ? 'Huihuan International (Тайчжоу) — глобальный сорсинг и подбор проверенных поставщиков в Китае, включая линейку БПЛА Likiu. Аудит заводов, контроль качества, прозрачные сделки.'
    : 'Huihuan International (Taizhou Huihuan International Trading Co., Ltd.) — one-stop global sourcing and supply chain matching, including the Likiu UAV, UGV and counter-UAV product line. Factory audits, QC, transparent direct-sign direct-pay trade.'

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

  const stats = [
    { value: a?.stat1Value || '10+', label: a?.stat1Label || 'Years of procurement experience' },
    { value: a?.stat2Value || '3000+', label: a?.stat2Label || 'Vetted supplier factories' },
    { value: a?.stat3Value || '1400+', label: a?.stat3Label || 'Product sub-categories covered' },
    { value: a?.stat4Value || '1%', label: a?.stat4Label || 'Transparent service fee' }
  ]

  const steps = [
    { icon: Compass, title: a?.step1Title || '1. Requirement Analysis & Matching', desc: a?.step1Desc || 'Tell us what you need. We analyse the requirement and match it against 3,000+ vetted supplier factories.' },
    { icon: ShieldCheck, title: a?.step2Title || '2. Supplier Verification & Audit', desc: a?.step2Desc || 'We verify business licences, audit production capability and shortlist only factories that pass.' },
    { icon: Handshake, title: a?.step3Title || '3. Negotiation & Sampling', desc: a?.step3Desc || 'We negotiate pricing, arrange samples and iterate until the specification is right.' },
    { icon: Factory, title: a?.step4Title || '4. Transparent Trade Execution', desc: a?.step4Desc || 'One shared group chat with you, us and the factory. Contract and payment go directly from you to the factory — no hidden markups.' },
    { icon: Ship, title: a?.step5Title || '5. Quality Control & Shipment', desc: a?.step5Desc || 'In-process monitoring, pre-shipment inspection, export documentation and logistics supervision until goods arrive.' }
  ]

  const companyRows = [
    { label: a?.companyNameLabel || 'Company Name', value: a?.companyNameValue || 'Taizhou Huihuan International Trading Co., Ltd.' },
    { label: a?.usccLabel || 'Unified Social Credit Code', value: a?.usccValue || '91331002MAKHM19P30' },
    { label: a?.foundedLabel || 'Date of Establishment', value: a?.foundedValue || '6 July 2026' },
    { label: a?.legalRepLabel || 'Legal Representative', value: a?.legalRepValue || 'Zhou Hui' },
    { label: a?.addressLabel || 'Registered Address', value: a?.addressValue || 'Workstation 5F001-8-18, Block D, No. 89 Yintai Road, Hongjia Subdistrict, Jiaojiang District, Taizhou, Zhejiang, China' }
  ]

  const buyingItems = (a?.buyingItems || 'Sulfur, White Sugar, Memory (RAM), Hard Drives, Graphics Cards, Servers, PCTG, PCTA').split(/[,，、]/).map(s => s.trim()).filter(Boolean)
  const sellingItems = (a?.sellingItems || 'Drones & Unmanned Systems, 3D-Printed Houses, Furniture, Plastics (PVC/PE/EPS), Chemicals (Methanol/Lubricants), Electronics (Batteries/Cables), Machinery (Pumps/Molds), Hardware & Tools, Garments, Toys, Frozen Food — and 70+ more').split(/[,，、]/).map(s => s.trim()).filter(Boolean)

  return (
    <>
      {/* SEO Meta Tags */}
      <PageMeta page="about" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        {language === 'ru' && <link rel="canonical" href="https://fixr2026.com/ru/about" />}
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-20 border-b">
          <div className="container-custom text-center">
            <div className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-4 py-1 rounded-full text-sm font-medium mb-6">
              {a?.heroBadge || 'GLOBAL SOURCING & SUPPLY CHAIN MATCHING'}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent" dangerouslySetInnerHTML={{ __html: a?.heroTitle || 'One-stop global sourcing,<br />done transparently.' }} />
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-4 font-medium">
              {a?.heroSubtitle || 'We match global buyers with verified Chinese manufacturers — and help Chinese sellers reach the world.'}
            </p>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-8">
              {a?.heroDescription || 'Taizhou Huihuan International Trading Co., Ltd. (Huihuan International) was founded in July 2026 in Taizhou, Zhejiang — a one-stop sourcing partner covering supplier vetting, factory audits, production monitoring, quality control and shipment supervision.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-block">{a?.startProject || 'Talk to our team ->'}</a>
              <a href="#process" className="btn-outline inline-block">{a?.viewProcess || 'View process'}</a>
            </div>
          </div>
        </div>

        {/* Who We Are Section */}
        <section className="py-20">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 border-l-4 border-blue-600 pl-6">{a?.storyTitle || 'Who We Are'}</h2>
            <div className="max-w-4xl space-y-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              <p dangerouslySetInnerHTML={{ __html: a?.storyP1 || '<strong>Huihuan International is an independent trading company — not a factory.</strong> We sit on your side of the table: sourcing, verifying and managing Chinese suppliers so you can buy with confidence.' }} />
              <p>{a?.storyP2 || 'Our mission is two-way matching — finding the right Chinese buyers for global sellers, and the right Chinese suppliers for global buyers. One team covers requirement analysis, supplier verification, price negotiation, sampling and on-the-ground quality control.'}</p>
              <p dangerouslySetInnerHTML={{ __html: a?.storyP3 || 'In unmanned systems, we promote and export the <strong>Likiu product line</strong> manufactured by our partner factory Zhongke Lijiu (Jinan) Robot Co., Ltd. — a high-tech enterprise (Cert. No. GR202237005649) covering agricultural, heavy-lift cargo, firefighting, tethered, reconnaissance and counter-UAV platforms.' }} />
              <p>{a?.storyP4 || 'Contracts and payments go directly between buyer and factory. We orchestrate the process end to end — and if a factory ever fails to deliver, we take over and make it right.'}</p>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-16 bg-blue-900 dark:bg-slate-900 text-white">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">{a?.statsTitle || 'By the Numbers'}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-blue-300 mb-2">{s.value}</div>
                  <div className="text-sm md:text-base text-white/80">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section (5 steps) */}
        <section id="process" className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 border-l-4 border-blue-600 pl-6">{a?.processTitle || 'How We Work'}</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 pl-6">{a?.processSubtitle || 'A clear path from first inquiry to goods delivered.'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-base font-bold mb-3 text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-20">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 border-l-4 border-blue-600 pl-6">{a?.founderTitle || 'Meet the Founder'}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* Photos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div
                    className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-2xl flex items-center justify-center overflow-hidden relative group cursor-pointer shadow-md"
                    onDoubleClick={() => handleDoubleClick('/images/founder-photo-1.jpg')}
                  >
                    <img
                      src="/images/founder-photo-1.jpg"
                      alt={a?.founderPhotoAlt || 'Zhou Hui, founder of Huihuan International'}
                      className="w-full h-full object-cover transition-transform duration-300"
                      style={{ transform: `rotate(${imageRotation['/images/founder-photo-1.jpg'] || 0}deg)` }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleRotate('/images/founder-photo-1.jpg') }}
                        className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                        title="Rotate 90°"
                      >
                        <RotateCw className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center font-medium">{a?.founderName || 'Zhou Hui'}</p>
                </div>
                <div>
                  <div
                    className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-2xl flex items-center justify-center overflow-hidden relative group cursor-pointer shadow-md"
                    onDoubleClick={() => handleDoubleClick('/images/founder-export-id.jpg')}
                  >
                    <img
                      src="/images/founder-export-id.jpg"
                      alt={a?.exportIdPhotoAlt || 'Zhou Hui holding a handwritten sign reading Export ID 47631'}
                      className="w-full h-full object-cover transition-transform duration-300"
                      style={{ transform: `rotate(${imageRotation['/images/founder-export-id.jpg'] || 0}deg)` }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleRotate('/images/founder-export-id.jpg') }}
                        className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                        title="Rotate 90°"
                      >
                        <RotateCw className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">{a?.exportIdCaption || 'Identity verification photo — Export ID 47631'}</p>
                </div>
              </div>
              {/* Bio */}
              <div className="space-y-5">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{a?.founderName || 'Zhou Hui'}</h3>
                <p className="text-lg font-medium text-blue-700 dark:text-blue-400">{a?.founderRole || 'Founder & Managing Director'}</p>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{a?.founderBioP1 || 'Zhou Hui has spent over ten years in procurement and international trade, building a network of 3,000+ verified factories across 1,400+ product sub-categories.'}</p>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{a?.founderBioP2 || 'He personally leads every sourcing project — from first RFQ to final shipment — and is your direct point of contact throughout.'}</p>
                <a
                  href="https://linkedin.com/in/hui-zhou-926371438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  {a?.founderLinkedin || 'Connect on LinkedIn'}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 border-l-4 border-blue-600 pl-6">{a?.credentialsTitle || 'Company Credentials'}</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 pl-6">{a?.credentialsSubtitle || 'Official registration documents, verifiable in public records.'}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Business License Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-6 text-center">{a?.businessLicenseCardTitle || 'Business License'}</h3>
                <div
                  className="aspect-[4/3] bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center overflow-hidden relative group cursor-pointer mb-3"
                  onDoubleClick={() => handleDoubleClick('/images/business-license.jpg')}
                >
                  <img
                    src="/images/business-license.jpg"
                    alt={a?.businessLicenseAlt || 'Business License of Taizhou Huihuan International Trading Co., Ltd.'}
                    className="w-full h-full object-contain transition-transform duration-300"
                    style={{ transform: `rotate(${imageRotation['/images/business-license.jpg'] || 0}deg)` }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRotate('/images/business-license.jpg') }}
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-5 h-5 text-gray-700" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">{a?.businessLicenseCaption || 'Issued by Taizhou Jiaojiang District Market Supervision Administration'}</p>
              </div>

              {/* Customs Registration Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-6 text-center">{a?.customsCardTitle || 'China Customs Registration'}</h3>
                <div
                  className="aspect-[4/3] bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center overflow-hidden relative group cursor-pointer mb-3"
                  onDoubleClick={() => handleDoubleClick('/images/customs-registration.jpg')}
                >
                  <img
                    src="/images/customs-registration.jpg"
                    alt={a?.customsAlt || 'China International Trade Single Window registration of Taizhou Huihuan International Trading Co., Ltd.'}
                    className="w-full h-full object-contain object-top transition-transform duration-300"
                    style={{ transform: `rotate(${imageRotation['/images/customs-registration.jpg'] || 0}deg)` }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRotate('/images/customs-registration.jpg') }}
                      className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-5 h-5 text-gray-700" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">{a?.customsCaption || 'Verified enterprise on the China International Trade Single Window'}</p>
              </div>
            </div>
            <p className="text-center text-sm text-slate-400 dark:text-slate-500 mb-10">{a?.viewerHint || 'Double-click the image to enlarge'}</p>

            {/* Company Info Table */}
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold mb-6 text-center">{a?.companyInfoTitle || 'Company Information'}</h3>
              <dl className="space-y-4">
                {companyRows.map((row, i) => (
                  <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                    <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">{row.label}</dt>
                    <dd className="sm:col-span-2 text-sm text-slate-800 dark:text-slate-200 font-medium">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Trade Categories Section */}
        <section className="py-20">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 border-l-4 border-blue-600 pl-6">{a?.tradeTitle || 'What We Buy & Sell'}</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 pl-6">{a?.tradeSubtitle || 'Two-way trade matching across 80+ product categories.'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Buying */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-8 border border-emerald-200 dark:border-emerald-800">
                <h3 className="text-xl font-bold mb-2 text-emerald-800 dark:text-emerald-300">{a?.buyingTitle || 'We Buy (for global sellers)'}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">{a?.buyingDesc || 'Products global suppliers want to sell into China — we find the Chinese buyers.'}</p>
                <div className="flex flex-wrap gap-2">
                  {buyingItems.map((item, i) => (
                    <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-full text-sm font-medium text-slate-700 dark:text-slate-200 border border-emerald-200 dark:border-emerald-700">{item}</span>
                  ))}
                </div>
              </div>
              {/* Selling */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-bold mb-2 text-blue-800 dark:text-blue-300">{a?.sellingTitle || 'We Sell (for global buyers)'}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">{a?.sellingDesc || 'Verified Chinese supply across 80+ categories — including our flagship drone product line.'}</p>
                <div className="flex flex-wrap gap-2">
                  {sellingItems.map((item, i) => (
                    <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-full text-sm font-medium text-slate-700 dark:text-slate-200 border border-blue-200 dark:border-blue-700">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA + Contact Section */}
        <section className="py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{a?.ctaTitle || 'Need a reliable China sourcing partner?'}</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">{a?.ctaDescription || 'Send us your requirement — we reply with matched suppliers, a realistic lead time and a transparent quotation.'}</p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a href="/contact" className="btn-primary inline-block bg-white !text-blue-900 hover:bg-blue-50">{a?.getInTouch || 'Get in Touch'}</a>
              <a href="https://wa.me/8618627407019" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">
                <MessageCircle className="w-5 h-5" /> WhatsApp +86 186 2740 7019
              </a>
              <a href="https://t.me/sardenesy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">
                <Send className="w-5 h-5" /> Telegram @sardenesy
              </a>
              <a href="mailto:sardenesy@gmail.com" className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">
                <Mail className="w-5 h-5" /> sardenesy@gmail.com
              </a>
              <a href="https://x2xhub.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">
                <Globe className="w-5 h-5" /> x2xhub.com
              </a>
            </div>
            <p className="text-sm text-white/60">
              WeChat {18627407019} · Zangi 18-7793-4838 · Telegram @turrit
              {' — '}{a?.contactNote || 'We usually reply within one business day.'}
            </p>
          </div>
        </section>
      </div>

      {/* Image Viewer Modal */}
      {selectedImage && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            onClick={closeModal}
            title="Close"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="max-w-[90vw] max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-[85vh] object-contain transition-transform duration-200 cursor-move"
              style={{
                transform: `rotate(${imageRotation[selectedImage] || 0}deg) scale(${imageScale[selectedImage] || 1})`
              }}
              onWheel={(e) => handleWheel(e, selectedImage)}
            />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              onClick={(e) => { e.stopPropagation(); handleRotate(selectedImage) }}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              title="Rotate 90°"
            >
              <RotateCw className="w-5 h-5 text-white" />
            </button>
            <span className="text-white/60 text-sm">Scroll to zoom · ESC to close</span>
          </div>
        </div>
      )}
    </>
  )
}

export default AboutPage
