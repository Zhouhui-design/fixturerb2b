/* Generate the small, explicit sitemap from the current product/case/blog data.
 * The site exposes English canonical URLs and Russian /ru mirrors. Other UI
 * languages are selectable on those pages but do not have separate indexable URLs.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const site = 'https://fixr2026.com'
const today = new Date().toISOString().slice(0, 10)
const enLocale = await readFile(path.join(root, 'src/i18n/locales/en.ts'), 'utf8')
const caseConfig = await readFile(path.join(root, 'src/config/cases.ts'), 'utf8')
const blogData = await readFile(path.join(root, 'src/data/blogPosts.ts'), 'utf8')
const productCount = (enLocale.match(/^\s{4}\{$/gm) ? null : null) ||
  Number(enLocale.match(/"items":\s*\[([\s\S]*?)\]\s*\},\s*productsPage:/)?.[1].match(/"name":/g)?.length || 0)
const caseIds = [...caseConfig.matchAll(/^\s*id:\s*(\d+),/gm)].map(m => Number(m[1]))
const blogSlugs = [...blogData.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map(m => m[1])
if (productCount !== 17 || caseIds.length !== 5 || blogSlugs.length !== 2) {
  throw new Error(`Unexpected route data: products=${productCount}, cases=${caseIds.length}, blogs=${blogSlugs.length}`)
}

const staticPaths = ['/', '/products', '/cases', '/about', '/contact', '/blog']
const paths = [
  ...staticPaths,
  ...Array.from({ length: productCount }, (_, i) => `/products/${i + 1}`),
  ...caseIds.map(id => `/cases/${id}`),
  ...blogSlugs.map(slug => `/blog/${slug}`),
]
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const alternates = p => {
  const ru = `/ru${p === '/' ? '' : p}`
  return [
    `    <xhtml:link rel="alternate" hreflang="en" href="${site}${escape(p)}" />`,
    `    <xhtml:link rel="alternate" hreflang="ru" href="${site}${escape(ru)}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${escape(p)}" />`,
  ].join('\n')
}
const urlNode = (p, russian = false) => {
  const loc = russian ? `/ru${p === '/' ? '' : p}` : p
  const priority = p === '/' ? (russian ? '0.9' : '1.0') : p.startsWith('/blog/') || p.startsWith('/products/') || p.startsWith('/cases/') ? '0.8' : '0.7'
  return [
    '  <url>',
    `    <loc>${site}${escape(loc)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${p === '/' || p === '/products' ? 'weekly' : 'monthly'}</changefreq>`,
    `    <priority>${priority}</priority>`,
    alternates(p),
    '  </url>',
  ].join('\n')
}
const header = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">`
const xml = `${header}\n${paths.map(p => `${urlNode(p)}\n${urlNode(p, true)}`).join('\n')}\n</urlset>\n`
const ruXml = `${header}\n${paths.map(p => urlNode(p, true)).join('\n')}\n</urlset>\n`
await writeFile(path.join(root, 'public/sitemap.xml'), xml)
await writeFile(path.join(root, 'public/sitemap-ru.xml'), ruXml)
console.log(`Generated ${paths.length * 2} bilingual URLs (${paths.length} English + ${paths.length} Russian).`)
