import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Button } from '../ui/button'
import { LazyImage } from '../ui/LazyImage'
import { useLanguage } from '../../contexts/LanguageContext'

const HeroSection = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: '/images/masteel/project-hzmb.jpg',
      alt: 'Hong Kong-Zhuhai-Macao Bridge port inspection building, a Ma Steel catalogue application reference'
    },
    {
      image: '/images/masteel/steel-coils.jpg',
      alt: 'Industrial building roof and wall cladding shown in the Ma Steel catalogue'
    },
    {
      image: '/images/masteel/project-metro.jpg',
      alt: 'Shenzhen Metro Line 6 noise barrier, a Ma Steel catalogue application reference'
    },
    {
      image: '/images/masteel/logistics-roof.jpg',
      alt: 'Logistics warehouse roof shown in the Ma Steel functional coating catalogue'
    },
    {
      image: '/images/masteel/project-kunming.jpg',
      alt: 'Kunming Convention and Exhibition Center, a Ma Steel catalogue application reference'
    },
    {
      image: '/images/masteel/coating-control-room.jpg',
      alt: 'Coating production control room shown in the Ma Steel catalogue'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow - Smooth right-to-left sliding */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="flex h-full transition-transform duration-[2000ms] ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="w-full h-full flex-shrink-0 relative"
            >
              <LazyImage
                src={slide.image}
                alt={slide.alt}
                priority={index === 0} // 第一张图片优先加载
              />
              <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80" />
            </div>
          ))}
        </div>
      </div>

      {/* Static Background Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(210,180,140,0.15),transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Main Title */}
          <h1 className="heading-1 font-bold tracking-tight fade-in-up animate-delay-200">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-4xl mx-auto fade-in-up animate-delay-400">
            {t.hero.subtitle}
          </p>

          {/* Trust Statement */}
          <div className="glass-dark rounded-2xl p-6 max-w-3xl mx-auto border border-white/20 fade-in-up animate-delay-600">
            <p className="text-sm md:text-base leading-relaxed text-white/90">
              {t.hero.trustStatement}
            </p>
          </div>

          {/* CTA Button - Only Contact Expert */}
          <div className="flex items-center justify-center pt-4 fade-in-up animate-delay-800">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white/50 text-white hover:bg-white hover:text-charcoal hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              onClick={() => navigate('/contact')}
            >
              {t.hero.contactExpert}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <ChevronDown className="w-8 h-8 text-white/70 hover:text-white transition-colors cursor-pointer" />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 flex space-x-2 glass px-4 py-2 rounded-full">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-wood w-8' : 'bg-white/40 w-2 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
