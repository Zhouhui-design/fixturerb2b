import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Google Analytics 4 事件追踪组件
 * 自动追踪页面浏览和自定义事件
 */

declare global {
  interface Window {
    gtag: (...args: any[]) => void
  }
}

export const usePageTracking = () => {
  const location = useLocation()

  useEffect(() => {
    // 追踪页面浏览
    if (typeof window.gtag === 'function') {
      window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID, {
        page_path: location.pathname + location.search,
        page_title: document.title
      })
    }
  }, [location])
}

/**
 * 追踪自定义事件
 */
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, any>
) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventParams)
  }
}

/**
 * CTA按钮点击追踪
 */
export const trackCTAClick = (ctaName: string, ctaLocation: string) => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    cta_location: ctaLocation,
    timestamp: new Date().toISOString()
  })
}

/**
 * 表单提交追踪
 */
export const trackFormSubmit = (formName: string, success: boolean) => {
  trackEvent('form_submit', {
    form_name: formName,
    success: success,
    timestamp: new Date().toISOString()
  })
}

/**
 * 产品查看追踪
 */
export const trackProductView = (productId: string, productName: string) => {
  trackEvent('view_item', {
    item_id: productId,
    item_name: productName,
    timestamp: new Date().toISOString()
  })
}

/**
 * 聊天窗口打开追踪
 */
export const trackChatOpen = (platform: string) => {
  trackEvent('chat_open', {
    platform: platform,
    timestamp: new Date().toISOString()
  })
}

/**
 * 文件下载追踪
 */
export const trackFileDownload = (fileName: string, fileType: string) => {
  trackEvent('file_download', {
    file_name: fileName,
    file_type: fileType,
    timestamp: new Date().toISOString()
  })
}

/**
 * 视频播放追踪
 */
export const trackVideoPlay = (videoTitle: string, videoDuration: number) => {
  trackEvent('video_play', {
    video_title: videoTitle,
    video_duration: videoDuration,
    timestamp: new Date().toISOString()
  })
}

/**
 * 搜索追踪
 */
export const trackSearch = (searchTerm: string, resultsCount: number) => {
  trackEvent('search', {
    search_term: searchTerm,
    results_count: resultsCount,
    timestamp: new Date().toISOString()
  })
}

/**
 * 社交媒体分享追踪
 */
export const trackSocialShare = (platform: string, contentTitle: string) => {
  trackEvent('social_share', {
    social_platform: platform,
    content_title: contentTitle,
    timestamp: new Date().toISOString()
  })
}

/**
 * 滚动深度追踪
 */
export const trackScrollDepth = (depth: number) => {
  trackEvent('scroll_depth', {
    depth_percentage: depth,
    timestamp: new Date().toISOString()
  })
}

/**
 * 错误追踪
 */
export const trackError = (errorType: string, errorMessage: string) => {
  trackEvent('error', {
    error_type: errorType,
    error_message: errorMessage,
    timestamp: new Date().toISOString()
  })
}

const GA4Tracker = () => {
  usePageTracking()
  return null
}

export default GA4Tracker
