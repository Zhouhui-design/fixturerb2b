/* Render the real React pages at build time, so crawlers get the correct
 * title, description, canonical and content without a paid rendering service.
 * Run after `vite build` while `vite preview` listens on SEO_PREVIEW_PORT.
 */
import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const port = Number(process.env.SEO_PREVIEW_PORT || 8197)
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome-stable'
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>https:\/\/fixr2026\.com([^<]*)<\/loc>/g)]
  .map(([, pathname]) => pathname || '/')
const notFound = '<meta name="robots" content="noindex, nofollow" />'
const vite = spawn(process.execPath, [
  path.join(root, 'node_modules/vite/bin/vite.js'), 'preview',
  '--host', '127.0.0.1', '--port', String(port), '--strictPort',
], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
let viteLog = ''
vite.stdout.on('data', chunk => { viteLog += chunk })
vite.stderr.on('data', chunk => { viteLog += chunk })
let browser
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
try {
  let ready = false
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/`)).ok) { ready = true; break }
    } catch { /* Vite is still starting. */ }
    await sleep(250)
  }
  if (!ready) throw new Error(`Preview failed to start: ${viteLog}`)
  browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--no-proxy-server'],
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 1365, height: 900 })
  // Analytics/chat widgets are irrelevant to the static SEO shell and can
  // keep network connections open indefinitely. They remain unchanged in
  // the JavaScript bundle sent to real visitors.
  await page.setRequestInterception(true)
  page.on('request', request => {
    const url = new URL(request.url())
    const local = url.hostname === '127.0.0.1' || url.hostname === 'localhost'
    if (!local && (url.protocol === 'https:' || url.protocol === 'wss:')) {
      return request.abort()
    }
    return request.continue()
  })
  const results = []
  for (const pathname of urls) {
    const locale = pathname === '/ru' || pathname.startsWith('/ru/') ? 'ru' : 'en'
    await page.setCacheEnabled(false)
    await page.evaluateOnNewDocument(lang => { localStorage.setItem('language', lang) }, locale)
    const response = await page.goto(`http://127.0.0.1:${port}${pathname}`, {
      waitUntil: 'domcontentloaded', timeout: 60000,
    })
    await page.waitForSelector('#root h1', { timeout: 20000 })
    const expectedCanonical = `https://fixr2026.com${pathname === '/' ? '/' : pathname}`
    // Locale dictionaries load asynchronously. Do not snapshot the first
    // English frame of a Russian route.
    await page.waitForFunction(expected => {
      return document.querySelector('html')?.lang === expected.lang &&
        document.querySelector('link[rel="canonical"][data-rh]')?.href === expected.canonical &&
        !document.body.innerText.includes('Loading...')
    }, { timeout: 25000 }, { lang: locale, canonical: expectedCanonical })
    await page.evaluate(() => document.fonts.ready)
    // PageMeta owns these tags after hydration. Remove the root shell's
    // homepage-only versions, which react-helmet-async does not manage.
    await page.evaluate(() => {
      document.querySelectorAll([
        'link[rel="canonical"]:not([data-rh])',
        'link[rel="alternate"]:not([data-rh])',
        'meta[name="description"]:not([data-rh])',
        'meta[name="robots"]:not([data-rh])',
        'meta[property^="og:"]:not([data-rh])',
        'meta[name^="twitter:"]:not([data-rh])',
      ].join(',')).forEach(el => el.remove())
    })
    if (!response || response.status() >= 400) throw new Error(`${pathname}: preview HTTP ${response?.status()}`)
    const html = await page.content()
    const canonical = await page.$eval('link[rel="canonical"]', el => el.href)
    if (canonical !== expectedCanonical) {
      throw new Error(`${pathname}: unexpected canonical ${canonical}`)
    }
    if (html.includes(notFound)) throw new Error(`${pathname}: sitemap URL rendered as 404`)
    const output = path.join(dist, pathname, 'index.html')
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(output, html)
    results.push({ pathname, title: await page.title(), bytes: Buffer.byteLength(html) })
    console.log(`✓ ${pathname} — ${results.at(-1).title}`)
  }
  // Unknown URLs keep the SPA's noindex fallback; Nginx supplies HTTP 404.
  await page.evaluateOnNewDocument(() => { localStorage.setItem('language', 'en') })
  await page.goto(`http://127.0.0.1:${port}/__seo_not_found__`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#root h1')
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"][data-rh]')?.href.endsWith('/__seo_not_found__'))
  await page.evaluate(() => {
    document.querySelectorAll('link[rel="canonical"]:not([data-rh]),meta[name="description"]:not([data-rh]),meta[name="robots"]:not([data-rh])').forEach(el => el.remove())
  })
  await writeFile(path.join(dist, '404.html'), await page.content())
  await writeFile(path.join(dist, 'seo-prerender-report.json'), JSON.stringify({ pages: results }, null, 2))
  console.log(`Rendered ${results.length} sitemap URLs plus 404.html.`)
} finally {
  await browser?.close()
  vite.kill('SIGTERM')
}
