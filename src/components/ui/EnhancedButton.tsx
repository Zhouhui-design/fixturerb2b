import { ButtonHTMLAttributes } from 'react'
import { ArrowRight, MessageCircle, Phone, Mail } from 'lucide-react'

/**
 * 增强版CTA按钮组件
 * - 视觉强化（渐变、阴影、动画）
 * - 多种样式变体
 * - 悬停效果优化
 * - 点击反馈
 */

interface EnhancedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  icon?: 'arrow' | 'chat' | 'phone' | 'email' | 'none'
  pulse?: boolean // 脉冲动画
  glow?: boolean // 发光效果
  fullWidth?: boolean
}

export const EnhancedButton = ({
  children,
  variant = 'primary',
  size = 'md',
  icon = 'none',
  pulse = false,
  glow = false,
  fullWidth = false,
  className = '',
  ...props
}: EnhancedButtonProps) => {
  // 基础样式
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2'

  // 变体样式
  const variantClasses = {
    primary: 'bg-gradient-to-r from-wood to-amber-600 text-white hover:from-amber-600 hover:to-wood shadow-lg hover:shadow-xl focus:ring-wood',
    secondary: 'bg-charcoal text-white hover:bg-gray-800 shadow-md hover:shadow-lg focus:ring-charcoal',
    outline: 'border-2 border-wood text-wood hover:bg-wood hover:text-white focus:ring-wood',
    ghost: 'text-wood hover:bg-wood/10 focus:ring-wood'
  }

  // 尺寸样式
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3',
    xl: 'px-10 py-5 text-xl gap-3'
  }

  // 脉冲动画
  const pulseClasses = pulse ? 'animate-pulse-slow' : ''

  // 发光效果
  const glowClasses = glow ? 'shadow-glow hover:shadow-glow-lg' : ''

  // 全宽
  const widthClasses = fullWidth ? 'w-full' : ''

  // 图标组件
  const IconComponent = {
    arrow: ArrowRight,
    chat: MessageCircle,
    phone: Phone,
    email: Mail,
    none: null
  }[icon]

  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${pulseClasses}
        ${glowClasses}
        ${widthClasses}
        ${className}
      `}
      {...props}
    >
      {children}
      {IconComponent && <IconComponent className="w-5 h-5" />}
    </button>
  )
}

/**
 * CTA卡片组件 - 用于突出显示重要行动号召
 */
interface CTACardProps {
  title: string
  description: string
  buttonText: string
  onButtonClick: () => void
  icon?: React.ReactNode
  highlight?: boolean
}

export const CTACard = ({
  title,
  description,
  buttonText,
  onButtonClick,
  icon,
  highlight = false
}: CTACardProps) => {
  return (
    <div className={`
      relative p-8 rounded-2xl transition-all duration-300
      ${highlight 
        ? 'bg-gradient-to-br from-wood/10 to-amber-500/10 border-2 border-wood shadow-xl hover:shadow-2xl' 
        : 'bg-white border border-gray-200 shadow-md hover:shadow-lg'
      }
    `}>
      {/* 装饰性背景 */}
      {highlight && (
        <div className="absolute inset-0 bg-gradient-to-br from-wood/5 to-transparent rounded-2xl pointer-events-none" />
      )}

      <div className="relative z-10">
        {/* 图标 */}
        {icon && (
          <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-wood/10 text-wood">
            {icon}
          </div>
        )}

        {/* 标题 */}
        <h3 className="text-2xl font-bold text-charcoal mb-3">
          {title}
        </h3>

        {/* 描述 */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          {description}
        </p>

        {/* 按钮 */}
        <EnhancedButton
          variant="primary"
          size="lg"
          icon="arrow"
          onClick={onButtonClick}
          fullWidth
        >
          {buttonText}
        </EnhancedButton>
      </div>
    </div>
  )
}

/**
 * 浮动CTA按钮 - 固定在页面底部
 */
interface FloatingCTAProps {
  text: string
  onClick: () => void
  visible?: boolean
}

export const FloatingCTA = ({ text, onClick, visible = true }: FloatingCTAProps) => {
  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
      <button
        onClick={onClick}
        className="
          flex items-center gap-2 px-6 py-4
          bg-gradient-to-r from-wood to-amber-600
          text-white font-semibold rounded-full
          shadow-2xl hover:shadow-wood/50
          transform hover:-translate-y-1 active:translate-y-0
          transition-all duration-300
          animate-bounce-slow
        "
      >
        <MessageCircle className="w-5 h-5" />
        {text}
      </button>
    </div>
  )
}

/**
 * 紧急CTA横幅
 */
interface UrgentCTABannerProps {
  message: string
  buttonText: string
  onButtonClick: () => void
  onClose?: () => void
}

export const UrgentCTABanner = ({
  message,
  buttonText,
  onButtonClick,
  onClose
}: UrgentCTABannerProps) => {
  return (
    <div className="relative bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-6">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center justify-center w-8 h-8 bg-white/20 rounded-full animate-pulse">
            🔥
          </span>
          <p className="font-medium">{message}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={onButtonClick}
            className="px-4 py-2 bg-white text-red-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            {buttonText}
          </button>
          
          {onClose && (
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
