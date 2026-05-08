import { useState, useEffect, useRef } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  width?: string | number
  height?: string | number
  priority?: boolean // 优先加载（首屏图片）
}

/**
 * 懒加载图片组件
 * - 使用Intersection Observer实现懒加载
 * - 支持WebP格式自动检测
 * - 平滑的淡入动画
 * - 骨架屏占位
 */
export const LazyImage = ({ 
  src, 
  alt, 
  className = '',
  width,
  height,
  priority = false
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(priority) // 优先加载的图片直接显示
  const [isInView, setIsInView] = useState(priority)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (priority) return // 优先加载的图片不需要观察

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '50px' // 提前50px开始加载
      }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => observer.disconnect()
  }, [priority])

  // 将.jpg/.png转换为.webp（如果浏览器支持）
  const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp')

  return (
    <div 
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* 骨架屏占位 */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
      )}

      {/* 实际图片 */}
      {isInView && (
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            width={width}
            height={height}
          />
        </picture>
      )}
    </div>
  )
}

export default LazyImage
