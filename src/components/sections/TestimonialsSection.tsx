import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { LazyImage } from '../ui/LazyImage'

interface Testimonial {
  id: string
  name: string
  company: string
  position: string
  rating: number
  text: string
  image?: string
  location: string
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jennifer Martinez',
    company: 'Boutique Élégance',
    position: 'Store Owner',
    rating: 5,
    text: 'The quality of fixtures exceeded our expectations. Our store looks amazing and customers love the new layout. Sales increased by 30% in the first month!',
    image: '/images-webp/eve-1.webp',
    location: 'New York, USA'
  },
  {
    id: '2',
    name: 'David Chen',
    company: 'Fashion Forward',
    position: 'Retail Manager',
    rating: 5,
    text: 'Professional service from start to finish. The team understood our brand perfectly and delivered custom solutions that fit our space beautifully.',
    image: '/images-webp/korea-1.webp',
    location: 'Los Angeles, USA'
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    company: 'La Mode Paris',
    position: 'Creative Director',
    rating: 5,
    text: 'Exceptional craftsmanship and attention to detail. These fixtures are not just functional but also beautiful design pieces that enhance our brand identity.',
    image: '/images-webp/badgley-1.webp',
    location: 'Paris, France'
  },
  {
    id: '4',
    name: 'Michael Thompson',
    company: 'Urban Style Co.',
    position: 'CEO',
    rating: 5,
    text: 'We\'ve worked with many fixture suppliers, but FixtureRB2B stands out for their innovation and customer service. Highly recommended!',
    image: '/images-webp/pullin-1.webp',
    location: 'London, UK'
  },
  {
    id: '5',
    name: 'Emma Wilson',
    company: 'Chic Boutique',
    position: 'Founder',
    rating: 5,
    text: 'The modular system allows us to reconfigure displays seasonally. It\'s been a game-changer for keeping our store fresh and engaging.',
    image: '/images-webp/hangzhou-womenswear-1.jpg',
    location: 'Sydney, Australia'
  },
  {
    id: '6',
    name: 'James Park',
    company: 'Seoul Fashion House',
    position: 'Design Director',
    rating: 5,
    text: 'Outstanding quality and fast delivery. The fixtures arrived perfectly packaged and installation was straightforward. Very satisfied!',
    image: '/images-webp/shirt-rack-1.jpg',
    location: 'Seoul, South Korea'
  }
]

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerPage >= testimonials.length ? 0 : prev + itemsPerPage
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev - itemsPerPage < 0 ? Math.max(0, testimonials.length - itemsPerPage) : prev - itemsPerPage
    )
  }

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerPage)

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-charcoal mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by retailers worldwide to create stunning retail spaces
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '50+', label: 'Countries Served' },
            { value: '4.9/5', label: 'Average Rating' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-gold/30 mb-4" />

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center">
                  {testimonial.image && (
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <LazyImage
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-charcoal">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.position}, {testimonial.company}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {testimonials.length > itemsPerPage && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="text-center mb-8">
            <p className="text-gray-600 text-sm uppercase tracking-wide">Trusted By Leading Brands</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            {['ZARA', 'H&M', 'UNIQLO', 'MANGO', 'COS'].map((brand) => (
              <div key={brand} className="text-2xl font-bold text-gray-400">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
