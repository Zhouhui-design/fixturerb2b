import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from 'lucide-react'
import { LazyImage } from '../components/ui/LazyImage'
import { EnhancedButton } from '../components/ui/EnhancedButton'
import { useLanguage } from '../contexts/LanguageContext'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  image: string
  category: string
  tags: string[]
}

const BlogDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [post, setPost] = useState<BlogPost | null>(null)

  useEffect(() => {
    // 模拟从API获取文章详情
    const samplePosts: Record<string, BlogPost> = {
      '1': {
        id: '1',
        title: 'How to Choose the Right Clothing Display Racks for Your Store',
        excerpt: 'Learn the key factors to consider when selecting display fixtures that enhance your retail space and boost sales.',
        content: `
          <h2>Introduction</h2>
          <p>Choosing the right clothing display racks is crucial for creating an inviting retail environment that drives sales. In this comprehensive guide, we'll walk you through the essential factors to consider.</p>
          
          <h2>1. Understand Your Space</h2>
          <p>Before selecting display racks, measure your store dimensions carefully. Consider ceiling height, floor space, and traffic flow patterns. The right fixtures should complement your space, not overwhelm it.</p>
          
          <h2>2. Know Your Merchandise</h2>
          <p>Different clothing types require different display solutions. Heavy coats need sturdy racks, while delicate items benefit from padded hangers and gentle support systems.</p>
          
          <h2>3. Consider Customer Experience</h2>
          <p>Your display racks should make shopping easy and enjoyable. Ensure adequate spacing between racks, proper lighting, and clear sightlines throughout the store.</p>
          
          <h2>4. Quality Matters</h2>
          <p>Invest in high-quality fixtures that will last. Cheap racks may save money initially but often need replacement within a year, costing more in the long run.</p>
          
          <h2>5. Flexibility and Modularity</h2>
          <p>Choose modular systems that can be reconfigured as your inventory changes. This flexibility allows you to adapt to seasonal collections and promotional displays.</p>
          
          <h2>Conclusion</h2>
          <p>Selecting the right display racks is an investment in your store's success. Take time to evaluate your needs, budget, and long-term goals before making a decision.</p>
        `,
        author: 'Sarah Johnson',
        date: '2026-05-01',
        readTime: '8 min read',
        image: '/images-webp/pullin-1.webp',
        category: 'Design Tips',
        tags: ['display racks', 'retail design', 'store layout']
      },
      '2': {
        id: '2',
        title: 'The Future of Retail Display: Trends for 2026',
        excerpt: 'Discover the latest trends in retail fixture design that are shaping the future of shopping experiences.',
        content: '<p>Full article content...</p>',
        author: 'Michael Chen',
        date: '2026-04-28',
        readTime: '10 min read',
        image: '/images-webp/badgley-1.webp',
        category: 'Industry Trends',
        tags: ['trends', 'innovation', 'future retail']
      }
    }

    if (id && samplePosts[id]) {
      setPost(samplePosts[id])
    }
  }, [id])

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading article...</p>
        </div>
      </div>
    )
  }

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-96 md:h-[500px]">
        <LazyImage
          src={post.image}
          alt={post.title}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/blog')}
          className="absolute top-6 left-6 flex items-center text-white hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Blog
        </button>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto">
            <span className="inline-block px-4 py-1 bg-gold text-charcoal text-sm font-semibold rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Article Body */}
          <div 
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Share & Bookmark */}
          <div className="flex items-center justify-between border-t border-b border-gray-200 py-6 mb-12">
            <span className="text-gray-600 font-medium">Share this article:</span>
            <div className="flex items-center gap-4">
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
              <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Bookmark className="w-4 h-4 mr-2" />
                Save
              </button>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-charcoal mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((item) => (
                <div 
                  key={item}
                  className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => navigate(`/blog/${item}`)}
                >
                  <h4 className="font-semibold text-charcoal mb-2 hover:text-gold transition-colors">
                    Related Article Title {item}
                  </h4>
                  <p className="text-gray-600 text-sm">Brief description of related article...</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-charcoal rounded-lg p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Retail Space?</h3>
            <p className="text-gray-300 mb-6">
              Contact our expert team for personalized fixture recommendations
            </p>
            <EnhancedButton
              variant="primary"
              size="lg"
              icon="arrow"
              glow={true}
              onClick={() => navigate('/contact')}
            >
              Get Free Consultation
            </EnhancedButton>
          </div>
        </div>
      </div>
    </article>
  )
}

export default BlogDetailPage
