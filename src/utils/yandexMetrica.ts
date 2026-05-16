/**
 * Yandex Metrica Event Tracking Helper
 * Provides convenient methods for tracking user interactions
 */

declare global {
  interface Window {
    ym: (counterId: number, action: string, ...args: any[]) => void
  }
}

const COUNTER_ID = 109217630

/**
 * Track a goal/event in Yandex Metrica
 * @param goalId - The goal ID configured in Yandex Metrica
 * @param params - Optional parameters
 */
export function trackGoal(goalId: string, params?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.ym) {
    try {
      window.ym(COUNTER_ID, 'reachGoal', goalId, params)
      console.log(`[Yandex Metrica] Goal tracked: ${goalId}`, params)
    } catch (error) {
      console.error('[Yandex Metrica] Failed to track goal:', error)
    }
  }
}

/**
 * Track form submission
 * @param formName - Name of the form
 * @param formData - Form data (optional)
 */
export function trackFormSubmission(formName: string, formData?: Record<string, any>) {
  trackGoal('form_submission', {
    form_name: formName,
    ...formData
  })
}

/**
 * Track button click
 * @param buttonName - Name/description of the button
 * @param context - Additional context (optional)
 */
export function trackButtonClick(buttonName: string, context?: Record<string, any>) {
  trackGoal('button_click', {
    button_name: buttonName,
    ...context
  })
}

/**
 * Track product view
 * @param productId - Product ID
 * @param productName - Product name
 */
export function trackProductView(productId: string, productName: string) {
  trackGoal('product_view', {
    product_id: productId,
    product_name: productName
  })
}

/**
 * Track add to cart/inquiry
 * @param productId - Product ID
 * @param productName - Product name
 */
export function trackAddToInquiry(productId: string, productName: string) {
  trackGoal('add_to_inquiry', {
    product_id: productId,
    product_name: productName
  })
}

/**
 * Track page scroll depth
 * @param percentage - Scroll percentage (25, 50, 75, 100)
 */
export function trackScrollDepth(percentage: number) {
  trackGoal('scroll_depth', {
    percentage: percentage
  })
}

/**
 * Track time on page
 * @param seconds - Time spent on page in seconds
 */
export function trackTimeOnPage(seconds: number) {
  trackGoal('time_on_page', {
    seconds: seconds
  })
}

/**
 * Track external link click
 * @param url - External URL
 * @param linkText - Link text
 */
export function trackExternalLink(url: string, linkText?: string) {
  trackGoal('external_link', {
    url: url,
    link_text: linkText
  })
}

/**
 * Track file download
 * @param fileName - File name
 * @param fileType - File type (pdf, doc, etc.)
 */
export function trackFileDownload(fileName: string, fileType: string) {
  trackGoal('file_download', {
    file_name: fileName,
    file_type: fileType
  })
}

/**
 * Track video play
 * @param videoTitle - Video title
 * @param duration - Video duration in seconds
 */
export function trackVideoPlay(videoTitle: string, duration?: number) {
  trackGoal('video_play', {
    video_title: videoTitle,
    duration: duration
  })
}

/**
 * Track language switch
 * @param fromLang - Source language
 * @param toLang - Target language
 */
export function trackLanguageSwitch(fromLang: string, toLang: string) {
  trackGoal('language_switch', {
    from_language: fromLang,
    to_language: toLang
  })
}

/**
 * Initialize common event listeners for automatic tracking
 */
export function initAutoTracking() {
  if (typeof window === 'undefined') return

  // Track all form submissions
  document.addEventListener('submit', (event) => {
    const form = event.target as HTMLFormElement
    if (form && form.tagName === 'FORM') {
      const formId = form.id || form.name || 'unnamed_form'
      trackFormSubmission(formId)
    }
  })

  // Track button clicks with data-track attribute
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement
    const trackableElement = target.closest('[data-track]') as HTMLElement
    
    if (trackableElement) {
      const trackName = trackableElement.getAttribute('data-track')
      if (trackName) {
        trackButtonClick(trackName)
      }
    }
  })

  // Track scroll depth (throttled)
  let scrollTracked: Set<number> = new Set()
  let scrollTimeout: ReturnType<typeof setTimeout> | null = null
  
  window.addEventListener('scroll', () => {
    if (scrollTimeout) return
    
    scrollTimeout = setTimeout(() => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      )
      
      // Track at 25%, 50%, 75%, 100%
      const thresholds: number[] = [25, 50, 75, 100]
      thresholds.forEach((threshold: number) => {
        if (scrollPercent >= threshold && !scrollTracked.has(threshold)) {
          trackScrollDepth(threshold)
          scrollTracked.add(threshold)
        }
      })
      
      scrollTimeout = null
    }, 500)
  })

  // Track time on page (every 30 seconds)
  let timeSpent = 0
  setInterval(() => {
    timeSpent += 30
    if (timeSpent % 60 === 0) { // Track every minute
      trackTimeOnPage(timeSpent)
    }
  }, 30000)
}
