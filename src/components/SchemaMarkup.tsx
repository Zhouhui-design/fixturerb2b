import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'

interface SchemaMarkupProps {
  type: 'organization' | 'product' | 'breadcrumb' | 'faq' | 'website' | 'localbusiness'
  data?: any
}

const ORGANIZATION_DESCRIPTION = 'Independent trading, sourcing and export service provider connecting global buyers with Chinese suppliers, including prepainted and color-coated steel information from Ma Steel’s 2026 architectural catalogue. Huihuan International is not the manufacturer or an authorized Ma Steel agent.'
const ORGANIZATION_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Workstation 5F001-8-18, Block D, No. 89 Yintai Road, Hongjia Subdistrict',
  addressLocality: 'Jiaojiang District, Taizhou',
  addressRegion: 'Zhejiang',
  addressCountry: 'CN'
}

/**
 * SchemaMarkup Component
 * Dynamically injects JSON-LD structured data into the page
 */
const SchemaMarkup: React.FC<SchemaMarkupProps> = ({ type, data }) => {
  let jsonLd = ''

  switch (type) {
    case 'organization':
      jsonLd = `
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Taizhou Huihuan International Trading Co., Ltd.",
          "alternateName": "Huihuan International",
          "url": "https://fixr2026.com",
          "logo": "https://fixr2026.com/logo.png",
          "description": ${JSON.stringify(ORGANIZATION_DESCRIPTION)},
          "foundingDate": "2026-07-06",
          "taxID": "91331002MAKHM19P30",
          "address": ${JSON.stringify(ORGANIZATION_ADDRESS)},
          "contactPoint": {
            "@type": "ContactPoint",
            "email": "sardenesy@gmail.com",
            "telephone": "+86-186-2740-7019",
            "contactType": "sales",
            "availableLanguage": ["English", "Chinese", "Spanish", "French", "German", "Japanese", "Korean", "Portuguese", "Russian", "Arabic"]
          },
          "sameAs": [
            "https://linkedin.com/in/hui-zhou-926371438"
          ]
        }
      `
      break

    case 'website':
      jsonLd = `
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Huihuan International",
          "url": "https://fixr2026.com",
          "description": "Prepainted and color-coated steel sourcing, supplier coordination and export support from an independent Chinese trading company.",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://fixr2026.com/products?search={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }
      `
      break

    case 'product':
      if (data) {
        const productSchema = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: data.name,
          description: data.description,
          image: Array.isArray(data.image) ? data.image : [data.image],
          brand: {
            '@type': 'Brand',
            name: data.brand || 'Ma Steel'
          },
          ...(data.manufacturer && {
            manufacturer: {
              '@type': 'Organization',
              name: data.manufacturer
            }
          }),
          offers: {
            '@type': 'Offer',
            url: data.url || `https://fixr2026.com${window.location.pathname}`,
            priceCurrency: data.currency || 'USD',
            ...(data.price && { price: data.price }),
            ...(data.availability && { availability: `https://schema.org/${data.availability}` }),
            seller: {
              '@type': 'Organization',
              name: 'Taizhou Huihuan International Trading Co., Ltd.'
            }
          }
        }

        jsonLd = JSON.stringify(productSchema)
      }
      break

    case 'breadcrumb':
      if (data && data.items) {
        const itemList = data.items.map((item: any, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url
        }))

        jsonLd = `
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": ${JSON.stringify(itemList)}
          }
        `
      }
      break

    case 'faq':
      if (data && data.questions) {
        const questions = data.questions.map((qa: any) => ({
          '@type': 'Question',
          name: qa.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: qa.answer
          }
        }))

        jsonLd = `
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": ${JSON.stringify(questions)}
          }
        `
      }
      break

    case 'localbusiness':
      jsonLd = `
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Taizhou Huihuan International Trading Co., Ltd.",
          "image": "https://fixr2026.com/logo.png",
          "url": "https://fixr2026.com",
          "telephone": "+86-18627407019",
          "email": "sardenesy@gmail.com",
          "address": ${JSON.stringify(ORGANIZATION_ADDRESS)},
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "18:00"
          },
          "priceRange": "$$"
        }
      `
      break

    default:
      return null
  }

  return (
    <Helmet>
      <script type="application/ld+json">{jsonLd}</script>
    </Helmet>
  )
}

export default SchemaMarkup
