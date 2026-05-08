import { useState, useEffect } from 'react'

/**
 * 全局Loading组件
 * 页面切换时显示加载状态
 */
export const PageLoader = () => {
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const handleStart = () => setIsLoading(true)
    const handleComplete = () => setIsLoading(false)

    // 监听路由变化（如果使用react-router）
    window.addEventListener('popstate', handleStart)
    
    // 模拟加载完成
    const timer = setTimeout(handleComplete, 500)

    return () => {
      window.removeEventListener('popstate', handleStart)
      clearTimeout(timer)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-4">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-wood rounded-full animate-spin"></div>
        </div>
        
        {/* Loading Text */}
        <p className="text-gray-600 text-sm font-medium animate-pulse">加载中...</p>
      </div>
    </div>
  )
}

/**
 * 骨架屏组件 - 通用
 */
interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'avatar'
  width?: string
  height?: string
  className?: string
  count?: number // 重复数量
}

export const Skeleton = ({ 
  variant = 'text', 
  width = '100%', 
  height,
  className = '',
  count = 1
}: SkeletonProps) => {
  const baseClasses = 'bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse rounded'
  
  const variantClasses = {
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: '',
    card: 'h-48 rounded-lg',
    avatar: 'w-12 h-12 rounded-full'
  }

  const skeletons = Array.from({ length: count })

  return (
    <>
      {skeletons.map((_, index) => (
        <div
          key={index}
          className={`${baseClasses} ${variantClasses[variant]} ${className}`}
          style={{ width, height }}
        />
      ))}
    </>
  )
}

/**
 * 产品卡片骨架屏
 */
export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Image placeholder */}
      <Skeleton variant="card" className="w-full h-64 rounded-none" />
      
      {/* Content */}
      <div className="p-6 space-y-3">
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
        
        {/* Button */}
        <Skeleton variant="rectangular" width="100%" height="40px" className="mt-4" />
      </div>
    </div>
  )
}

/**
 * 产品列表骨架屏
 */
export const ProductListSkeleton = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}

/**
 * 文本行骨架屏
 */
export const TextLinesSkeleton = ({ lines = 3 }: { lines?: number }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton 
          key={index} 
          variant="text" 
          width={index === lines - 1 ? '60%' : '100%'} 
        />
      ))}
    </div>
  )
}

/**
 * 图片占位符 - 模糊到清晰效果
 */
interface ImagePlaceholderProps {
  src: string
  alt: string
  className?: string
}

export const ImagePlaceholder = ({ src, alt, className = '' }: ImagePlaceholderProps) => {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Blur placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      
      {/* Actual image */}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-500 ${
          isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-xl'
        }`}
      />
    </div>
  )
}

/**
 * 进度条组件
 */
interface ProgressBarProps {
  progress: number // 0-100
  className?: string
}

export const ProgressBar = ({ progress, className = '' }: ProgressBarProps) => {
  return (
    <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
      <div
        className="bg-wood h-2 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  )
}
