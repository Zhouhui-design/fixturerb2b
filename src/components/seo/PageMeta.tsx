import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

interface PageMetaProps {
  /** Page key, e.g. 'home', 'products', 'product-detail', 'about', 'contact', 'cases', 'services', 'blog' */
  page: string
  /** Override title (defaults to per-language page title) */
  title?: string
  /** Override description */
  description?: string
  /** Product/Case ID for detail pages (used for canonical + hreflang) */
  id?: string | number
  /** Canonical path override (e.g. '/products/5') */
  canonicalPath?: string
  /** Image for OG/Twitter card */
  image?: string
  /** Set true to add noindex (e.g. for 404 / admin pages) */
  noindex?: boolean
}

const SITE_URL = 'https://fixr2026.com'
const SITE_NAME = 'Huihuan International'
const DEFAULT_IMAGE = 'https://fixr2026.com/images/og-drone.jpg'

// Per-page, per-language titles
const PAGE_TITLES: Record<string, Record<string, string>> = {
  home: {
    en: 'Huihuan International - One-Stop Global Sourcing | UAV, UGV & Counter-UAV Supply Chain',
    ru: 'Huihuan International — Глобальный сорсинг и подбор поставщиков в Китае',
    zh: '绘寰国际 - 一站式全球采购 | UAV、UGV 与反无人机供应链',
  },
  products: {
    en: 'Products - UAV, UGV & Counter-UAV Platforms | Huihuan International',
    ru: 'Продукция — БПЛА, Наземные дроны и РЭБ | Huihuan International',
    zh: '产品中心 - 无人机、无人车与反无人机平台 | 绘寰国际',
  },
  cases: {
    en: 'Case Studies - Global Sourcing Success Stories | Huihuan International',
    ru: 'Кейсы — Истории успеха в глобальном сорсинге | Huihuan International',
    zh: '客户案例 - 全球采购成功案例 | 绘寰国际',
  },
  services: {
    en: 'Services - Sourcing, Audit, QC & Logistics | Huihuan International',
    ru: 'Услуги — Сорсинг, аудит, контроль качества | Huihuan International',
    zh: '服务 - 采购、验厂、质检与物流 | 绘寰国际',
  },
  about: {
    en: 'About Us - Huihuan International | One-Stop Global Sourcing & Supply Chain Matching',
    ru: 'О нас - Huihuan International | Глобальный сорсинг и подбор поставщиков',
    zh: '关于我们 - 绘寰国际 | 一站式全球采购与供应链匹配',
  },
  contact: {
    en: 'Contact Us - Get a Quote | Huihuan International',
    ru: 'Контакты — Получить предложение | Huihuan International',
    zh: '联系我们 - 获取报价 | 绘寰国际',
  },
  blog: {
    en: 'Blog - Sourcing Insights & Industry News | Huihuan International',
    ru: 'Блог — Новости отрасли и сорсинга | Huihuan International',
    zh: '博客 - 采购洞察与行业资讯 | 绘寰国际',
  },
  'not-found': {
    en: '404 - Page Not Found | Huihuan International',
    ru: '404 — Страница не найдена | Huihuan International',
    zh: '404 - 页面未找到 | 绘寰国际',
  },
}

const PAGE_DESCRIPTIONS: Record<string, Record<string, string>> = {
  home: {
    en: 'One-stop global sourcing and supply chain matching. Verified Chinese suppliers — including the Likiu UAV, UGV and counter-UAV line — with factory audits, QC and transparent direct-sign direct-pay trade.',
    ru: 'Глобальный сорсинг и подбор проверенных поставщиков в Китае, включая линейку БПЛА Likiu. Аудит заводов, контроль качества, прозрачные сделки.',
    zh: '一站式全球采购与供应链匹配，验证过的中国供应商（包括 Likiu 无人机、UGV 与反无人机产品线），工厂审核、质检、透明直签直付贸易。',
  },
  products: {
    en: 'Browse the complete Likiu UAV, UGV and counter-UAV product line — agricultural, heavy-lift cargo, firefighting, tethered, reconnaissance drones and ground platforms, exported by Huihuan International.',
    ru: 'Полная линейка продукции Likiu — БПЛА для сельского хозяйства, грузоперевозок, пожаротушения, привязные и разведывательные дроны, а также наземные платформы UGV и РЭБ.',
    zh: '浏览完整 Likiu 无人机、无人车与反无人机产品线——农业、重型货运、消防、系留、侦察无人机及地面平台。',
  },
  cases: {
    en: 'Real sourcing cases from global buyers — drones, industrial equipment, consumer goods. See how Huihuan International delivers verified Chinese supply.',
    ru: 'Реальные кейсы глобальных покупателей — дроны, промышленное оборудование, потребительские товары. Узнайте, как Huihuan International поставляет проверенную продукцию из Китая.',
    zh: '来自全球买家的真实采购案例——无人机、工业设备、消费品。看绘寰国际如何交付验证过的中国供应。',
  },
  services: {
    en: 'End-to-end sourcing services: requirement analysis, supplier verification, factory audits, sampling, contract negotiation, quality control and shipment supervision.',
    ru: 'Комплексные услуги сорсинга: анализ требований, проверка поставщиков, аудит заводов, отбор образцов, контракты, контроль качества и логистика.',
    zh: '端到端采购服务：需求分析、供应商验证、工厂审核、样品确认、合同谈判、质量控制与发货监督。',
  },
  about: {
    en: 'Huihuan International (Taizhou Huihuan International Trading Co., Ltd.) — one-stop global sourcing and supply chain matching, including the Likiu UAV, UGV and counter-UAV product line.',
    ru: 'Huihuan International (Тайчжоу) — глобальный сорсинг и подбор проверенных поставщиков в Китае, включая линейку БПЛА Likiu.',
    zh: '绘寰国际（台州绘寰国际商贸有限公司）—— 一站式全球采购与供应链匹配，包括 Likiu 无人机、UGV 与反无人机产品线。',
  },
  contact: {
    en: 'Get in touch with Huihuan International for sourcing inquiries, product quotes and partnership opportunities. We reply within one business day.',
    ru: 'Свяжитесь с Huihuan International по вопросам сорсинга, расчёта цен и партнёрства. Отвечаем в течение одного рабочего дня.',
    zh: '联系绘寰国际进行采购咨询、产品报价与合作洽谈。一个工作日内回复。',
  },
  blog: {
    en: 'Sourcing insights, China supply chain news and industry trends from the Huihuan International team.',
    ru: 'Аналитика сорсинга, новости цепочек поставок Китая и отраслевые тренды от команды Huihuan International.',
    zh: '绘寰国际团队的采购洞察、中国供应链动态与行业趋势。',
  },
  'not-found': {
    en: 'The page you are looking for does not exist. Return to the homepage or browse our product catalog.',
    ru: 'Запрашиваемая страница не существует. Вернитесь на главную или посмотрите каталог продукции.',
    zh: '您访问的页面不存在。返回首页或浏览产品目录。',
  },
}

/**
 * PageMeta — per-page SEO meta tags (title, description, canonical, OG, Twitter, hreflang)
 *
 * Drop this component at the top of any page. It auto-detects language from
 * LanguageContext and constructs the canonical URL from the current location.
 */
const PageMeta: React.FC<PageMetaProps> = ({
  page,
  title,
  description,
  id,
  canonicalPath,
  image,
  noindex = false,
}) => {
  const { language } = useLanguage()
  const location = useLocation()

  // Resolve title/description with language fallback to English
  const langDict = (dict: Record<string, Record<string, string>>, key: string) =>
    dict[key]?.[language] || dict[key]?.en || ''

  const finalTitle = title || langDict(PAGE_TITLES, page) || SITE_NAME
  const finalDescription = description || langDict(PAGE_DESCRIPTIONS, page) || ''

  // Build canonical path: strip leading locale, keep the rest
  const pathParts = location.pathname.split('/').filter(Boolean)
  const supportedLanguages = ['en', 'zh', 'es', 'fr', 'de', 'ja', 'ko', 'ar', 'pt', 'ru']
  const isLocalePrefixed = pathParts.length > 0 && supportedLanguages.includes(pathParts[0])
  const pathWithoutLocale = isLocalePrefixed ? '/' + pathParts.slice(1).join('/') : location.pathname
  const basePath = canonicalPath || pathWithoutLocale || '/'

  // Canonical URL: for English it's the bare path; for RU it's /ru/...
  // All other languages fall back to the bare path (?lang= is not a real URL)
  const canonicalUrl =
    language === 'ru'
      ? `${SITE_URL}/ru${basePath === '/' ? '' : basePath}`
      : `${SITE_URL}${basePath}`

  // OG URL = current page URL (used by social scrapers)
  const ogUrl = `${SITE_URL}${location.pathname}`

  const ogImage = image || DEFAULT_IMAGE

  return (
    <Helmet>
      <html lang={language} />
      <title>{finalTitle}</title>
      <meta name="title" content={finalTitle} />
      <meta name="description" content={finalDescription} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={language === 'zh' ? 'zh_CN' : language === 'ru' ? 'ru_RU' : 'en_US'} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={ogUrl} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Hreflang — English canonical + Russian mirror */}
      <link rel="alternate" hrefLang="en" href={`${SITE_URL}${basePath}`} />
      <link rel="alternate" hrefLang="ru" href={`${SITE_URL}/ru${basePath === '/' ? '' : basePath}`} />
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${basePath}`} />
    </Helmet>
  )
}

export default PageMeta
