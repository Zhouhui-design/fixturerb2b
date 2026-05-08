import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { businessInfo, getOpeningHoursString } from '../../config/businessInfo'

/**
 * 增强版SEO结构化数据组件
 * 支持多种Schema类型，提升搜索引擎收录和排名
 */

interface ProductSchemaProps {
  name: string
  description: string
  image: string
  brand?: string
  price?: string
  currency?: string
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder'
}

interface FAQItem {
  question: string
  answer: string
}

interface ReviewSchemaProps {
  author: string
  rating: number
  reviewBody: string
  datePublished: string
}

/**
 * 动态注入JSON-LD结构化数据
 */
export const injectSchema = (schema: any) => {
  // 移除已存在的相同type的schema
  const existingScripts = document.querySelectorAll(`script[type="application/ld+json"][data-schema-type="${schema['@type']}"]`)
  existingScripts.forEach(script => script.remove())

  // 创建新的script标签
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.setAttribute('data-schema-type', schema['@type'])
  script.textContent = JSON.stringify(schema)
  document.head.appendChild(script)
}

/**
 * Product Schema - 产品结构化数据
 */
export const ProductSchema = ({ 
  name, 
  description, 
  image, 
  brand = 'FixtureRB2B',
  price,
  currency = 'USD',
  availability = 'InStock'
}: ProductSchemaProps) => {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name,
      description,
      image: `https://fixr2026.com${image}`,
      brand: {
        '@type': 'Brand',
        name: brand
      },
      ...(price && {
        offers: {
          '@type': 'Offer',
          priceCurrency: currency,
          price,
          availability: `https://schema.org/${availability}`,
          seller: {
            '@type': 'Organization',
            name: brand
          }
        }
      })
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="Product"]`)
      scripts.forEach(script => script.remove())
    }
  }, [name, description, image, brand, price, currency, availability])

  return null
}

/**
 * BreadcrumbList Schema - 面包屑导航结构化数据
 */
export const BreadcrumbSchema = ({ items }: { items: Array<{ name: string; url: string }> }) => {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `https://fixr2026.com${item.url}`
      }))
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="BreadcrumbList"]`)
      scripts.forEach(script => script.remove())
    }
  }, [items])

  return null
}

/**
 * FAQPage Schema - 常见问题结构化数据
 */
export const FAQSchema = ({ questions }: { questions: FAQItem[] }) => {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map(q => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.answer
        }
      }))
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="FAQPage"]`)
      scripts.forEach(script => script.remove())
    }
  }, [questions])

  return null
}

/**
 * Review/Rating Schema - 评价结构化数据
 */
export const ReviewSchema = ({ 
  productName,
  reviews 
}: { 
  productName: string
  reviews: ReviewSchemaProps[] 
}) => {
  useEffect(() => {
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: productName,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: averageRating.toFixed(1),
        reviewCount: reviews.length,
        bestRating: '5',
        worstRating: '1'
      },
      review: reviews.map(r => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: r.author
        },
        datePublished: r.datePublished,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.rating.toString(),
          bestRating: '5'
        },
        reviewBody: r.reviewBody
      }))
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="Product"]`)
      scripts.forEach(script => script.remove())
    }
  }, [productName, reviews])

  return null
}

/**
 * LocalBusiness Schema - 本地业务结构化数据
 */
export const LocalBusinessSchema = () => {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: businessInfo.name,
      legalName: businessInfo.legalName,
      description: businessInfo.description,
      url: 'https://fixr2026.com',
      logo: 'https://fixr2026.com/logo.png',
      image: 'https://fixr2026.com/images/factory-workshop.jpg',
      telephone: businessInfo.contact.phone,
      email: businessInfo.contact.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address.streetAddress,
        addressLocality: businessInfo.address.addressLocality,
        addressRegion: businessInfo.address.addressRegion,
        postalCode: businessInfo.address.postalCode,
        addressCountry: businessInfo.address.addressCountry
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: businessInfo.geo.latitude,
        longitude: businessInfo.geo.longitude
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00'
      },
      areaServed: businessInfo.serviceAreas.map(area => ({
        '@type': 'Place',
        name: area
      })),
      sameAs: Object.values(businessInfo.socialMedia).filter(Boolean),
      priceRange: '$$'
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="LocalBusiness"]`)
      scripts.forEach(script => script.remove())
    }
  }, [])

  return null
}

/**
 * Organization Schema - 公司结构化数据（增强版）
 */
export const EnhancedOrganizationSchema = () => {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'FixtureRB2B',
      url: 'https://fixr2026.com',
      logo: 'https://fixr2026.com/logo.png',
      description: 'Professional B2B store fixtures and display solutions for apparel retail',
      foundingDate: '2020',
      numberOfEmployees: '50-100',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'CN'
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'info@fixr2026.com',
        contactType: 'sales',
        availableLanguage: ['English', 'Chinese', 'Spanish', 'French', 'German', 'Japanese', 'Korean', 'Portuguese', 'Russian', 'Arabic']
      },
      sameAs: []
    }

    injectSchema(schema)

    return () => {
      const scripts = document.querySelectorAll(`script[data-schema-type="Organization"]`)
      scripts.forEach(script => script.remove())
    }
  }, [])

  return null
}

/**
 * Hreflang Tags - 多语言地域标签
 * 告诉搜索引擎哪个语言版本适合哪个地区
 */
export const HreflangTags = () => {
  useEffect(() => {
    // 定义语言和地区映射
    const hreflangs = [
      { lang: 'en', region: 'us', url: 'https://fixr2026.com/?lang=en' },
      { lang: 'zh', region: 'cn', url: 'https://fixr2026.com/?lang=zh' },
      { lang: 'ja', region: 'jp', url: 'https://fixr2026.com/?lang=ja' },
      { lang: 'ko', region: 'kr', url: 'https://fixr2026.com/?lang=ko' },
      { lang: 'fr', region: 'fr', url: 'https://fixr2026.com/?lang=fr' },
      { lang: 'de', region: 'de', url: 'https://fixr2026.com/?lang=de' },
      { lang: 'es', region: 'es', url: 'https://fixr2026.com/?lang=es' },
      { lang: 'pt', region: 'pt', url: 'https://fixr2026.com/?lang=pt' },
      { lang: 'ru', region: 'ru', url: 'https://fixr2026.com/?lang=ru' },
      { lang: 'ar', region: 'sa', url: 'https://fixr2026.com/?lang=ar' },
      { lang: 'x-default', region: '', url: 'https://fixr2026.com/?lang=en' },
    ]

    // 创建 link 标签
    hreflangs.forEach(({ lang, region, url }) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = region ? `${lang}-${region}` : lang
      link.href = url
      link.setAttribute('data-hreflang', 'true')
      document.head.appendChild(link)
    })

    return () => {
      // 清理
      const links = document.querySelectorAll('link[data-hreflang]')
      links.forEach(link => link.remove())
    }
  }, [])

  return null
}
