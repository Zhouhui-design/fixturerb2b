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
const DEFAULT_IMAGE = 'https://fixr2026.com/images/og-masteel.jpg'

// Per-page, per-language titles
const PAGE_TITLES: Record<string, Record<string, string>> = {
  home: {
    en: 'Prepainted & Color-Coated Steel Sourcing | Huihuan International',
    ru: 'Сорсинг стали с полимерным покрытием | Huihuan International',
    zh: '预涂与彩涂钢采购服务 | 绘寰国际',
  },
  products: {
    en: 'Prepainted & Color-Coated Steel Products | Huihuan International',
    ru: 'Сталь с полимерным и цветным покрытием | Huihuan International',
    zh: '预涂彩涂钢产品中心 | 绘寰国际',
  },
  cases: {
    en: 'Steel Applications & Sourcing References | Huihuan International',
    ru: 'Примеры применения стали и сорсинг | Huihuan International',
    zh: '钢材应用与采购参考 | 绘寰国际',
  },
  about: {
    en: 'About Huihuan International | Independent Steel Sourcing & Export Support',
    ru: 'О Huihuan International | Независимый сорсинг и экспорт стали',
    zh: '关于绘寰国际 | 独立钢材采购与出口服务商',
  },
  contact: {
    en: 'Contact Us - Get a Quote | Huihuan International',
    ru: 'Контакты — Получить предложение | Huihuan International',
    zh: '联系我们 - 获取报价 | 绘寰国际',
  },
  blog: {
    en: 'Blog - Prepainted Steel Buying Guides | Huihuan International',
    ru: 'Блог — руководства по выбору стали с покрытием | Huihuan International',
    zh: '博客 - 预涂彩涂钢采购指南 | 绘寰国际',
  },
  'not-found': {
    en: '404 - Page Not Found | Huihuan International',
    ru: '404 — Страница не найдена | Huihuan International',
    zh: '404 - 页面未找到 | 绘寰国际',
  },
}

const PAGE_DESCRIPTIONS: Record<string, Record<string, string>> = {
  home: {
    en: 'Huihuan International supports global buyers with prepainted and color-coated steel sourcing, including products described in Ma Steel’s 2026 architectural catalogue. Independent trading, sourcing and export support; not a manufacturer or authorized Ma Steel agent.',
    ru: 'Huihuan International помогает покупателям закупать сталь с преднанесённым и цветным покрытием, включая продукцию из архитектурного каталога Ma Steel 2026. Независимый трейдинг, сорсинг и экспортное сопровождение; не производитель и не уполномоченный агент Ma Steel.',
    zh: '绘寰国际为全球买家提供预涂与彩涂钢采购服务，包括马钢2026年建筑彩涂产品目录所列产品。我们是独立的贸易、采购与出口服务商，并非制造商，也不是马钢授权代理商。',
  },
  products: {
    en: 'Explore architectural prepainted steel options from Ma Steel’s 2026 catalogue: galvanized, galvalume and Zn-Al-Mg substrates, PE/SMP/HDP/PVDF topcoats and functional finishes. Confirm final specifications with the supplier and project requirements.',
    ru: 'Архитектурная сталь с покрытием по каталогу Ma Steel 2026: оцинкованная, галвалюм и Zn-Al-Mg подложки, покрытия PE/SMP/HDP/PVDF и функциональные решения. Итоговую спецификацию согласуйте с поставщиком и требованиями проекта.',
    zh: '了解马钢2026年目录中的建筑预涂钢方案：镀锌、镀铝锌及锌铝镁基板，PE/SMP/HDP/PVDF涂层和功能性涂层。最终规格须与供应商及项目要求确认。',
  },
  cases: {
    en: 'Review Huihuan International sourcing information and steel application references. Named projects are references from Ma Steel’s catalogue, not claims that Huihuan supplied them.',
    ru: 'Информация о сорсинге и примерах применения стали. Указанные проекты взяты из каталога Ma Steel и не означают, что Huihuan осуществляла их поставку.',
    zh: '查看绘寰国际采购信息与钢材应用参考。所列项目来自马钢目录，不代表绘寰国际供货。',
  },
  about: {
    en: 'Taizhou Huihuan International Trading Co., Ltd. is an independent trading, sourcing and export service provider in Taizhou, Zhejiang. Product information is sourced from Ma Steel’s 2026 architectural color-coated catalogue; Huihuan is not the manufacturer or an authorized Ma Steel agent.',
    ru: 'Taizhou Huihuan International Trading Co., Ltd. — независимая торговая, закупочная и экспортная компания в Тайчжоу, Чжэцзян. Информация о продукции взята из архитектурного каталога Ma Steel 2026; Huihuan не является производителем или уполномоченным агентом Ma Steel.',
    zh: '台州绘寰国际商贸有限公司是位于浙江台州的独立贸易、采购与出口服务商。产品信息来自马钢2026年建筑彩涂产品目录；绘寰国际不是制造商，也不是马钢授权代理商。',
  },
  contact: {
    en: 'Contact Huihuan International for prepainted steel sourcing, product and quotation questions. Email sardenesy@gmail.com or call +86 186 2740 7019.',
    ru: 'Свяжитесь с Huihuan International по вопросам закупки стали с покрытием и запроса предложений: sardenesy@gmail.com, +86 186 2740 7019.',
    zh: '联系绘寰国际咨询预涂钢采购、产品与报价事宜：sardenesy@gmail.com，+86 186 2740 7019。',
  },
  blog: {
    en: 'Original buying guides for selecting and requesting quotations for prepainted and color-coated steel, from substrate and coating selection to inspection and export details.',
    ru: 'Практические руководства по выбору стали с покрытием и запросу коммерческих предложений: подложка, покрытие, размеры, упаковка, экспорт и инспекция.',
    zh: '预涂与彩涂钢实用采购指南，涵盖基板与涂层选择、报价、规格、包装、出口及检验。',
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
