import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, User, ArrowRight, Search, Tag } from 'lucide-react'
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

const BlogPage = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // 示例博客文章（实际应该从API获取）
  useEffect(() => {
    const samplePosts: BlogPost[] = [
      {
        id: '1',
        title: 'How to Choose the Right Clothing Display Racks for Your Store',
        excerpt: 'Learn the key factors to consider when selecting display fixtures that enhance your retail space and boost sales.',
        content: 'Full article content here...',
        author: 'Sarah Johnson',
        date: '2026-05-01',
        readTime: '8 min read',
        image: '/images-webp/pullin-1.webp',
        category: 'Design Tips',
        tags: ['display racks', 'retail design', 'store layout']
      },
      {
        id: '2',
        title: 'The Future of Retail Display: Trends for 2026',
        excerpt: 'Discover the latest trends in retail fixture design that are shaping the future of shopping experiences.',
        content: 'Full article content here...',
        author: 'Michael Chen',
        date: '2026-04-28',
        readTime: '10 min read',
        image: '/images-webp/badgley-1.webp',
        category: 'Industry Trends',
        tags: ['trends', 'innovation', 'future retail']
      },
      {
        id: '3',
        title: 'Maximizing Small Retail Spaces with Smart Fixture Solutions',
        excerpt: 'Practical strategies for optimizing limited retail space using modular and versatile display systems.',
        content: 'Full article content here...',
        author: 'Emma Williams',
        date: '2026-04-25',
        readTime: '6 min read',
        image: '/images-webp/korea-1.webp',
        category: 'Space Optimization',
        tags: ['small spaces', 'modular design', 'efficiency']
      },
      {
        id: '4',
        title: 'Sustainable Materials in Modern Retail Fixtures',
        excerpt: 'Explore eco-friendly materials and sustainable practices in contemporary store fixture manufacturing.',
        content: 'Full article content here...',
        author: 'David Lee',
        date: '2026-04-20',
        readTime: '7 min read',
        image: '/images-webp/eve-1.webp',
        category: 'Sustainability',
        tags: ['eco-friendly', 'sustainable', 'green design']
      },
      {
        id: '5',
        title: 'Color Psychology in Retail Display Design',
        excerpt: 'Understanding how color choices in fixtures influence customer behavior and purchasing decisions.',
        content: 'Full article content here...',
        author: 'Lisa Anderson',
        date: '2026-04-15',
        readTime: '9 min read',
        image: '/images-webp/shirt-rack-1.jpg',
        category: 'Design Psychology',
        tags: ['color theory', 'psychology', 'customer experience']
      },
      {
        id: '6',
        title: 'Case Study: Transforming a Boutique with Custom Fixtures',
        excerpt: 'See how a small boutique increased foot traffic by 40% with strategic fixture placement and design.',
        content: 'Full article content here...',
        author: 'James Wilson',
        date: '2026-04-10',
        readTime: '12 min read',
        image: '/images-webp/hangzhou-womenswear-1.jpg',
        category: 'Case Studies',
        tags: ['case study', 'boutique', 'transformation']
      }
    ]
    setPosts(samplePosts)
  }, [])

  // 过滤文章
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // 获取所有分类
  const categories = ['all', ...Array.from(new Set(posts.map(post => post.category)))]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-charcoal via-charcoal/95 to-charcoal text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Retail Insights & Design Tips
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Expert advice on retail fixture design, space optimization, and industry trends
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pr-12 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gold text-charcoal shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <LazyImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold text-charcoal text-xs font-semibold rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-charcoal mb-3 line-clamp-2 group-hover:text-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Read More */}
                    <div className="flex items-center text-gold font-semibold group-hover:gap-2 transition-all">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-charcoal text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Need Expert Advice?</h2>
            <p className="text-gray-300 mb-8">
              Our team is ready to help you design the perfect retail space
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
      </section>
    </div>
  )
}

export default BlogPage
