import { useParams, useNavigate, Link } from 'react-router-dom'
import { Calendar, User, Clock, ArrowLeft, Share2 } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'
import PageMeta from '../components/seo/PageMeta'

const BlogDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  // Match by slug (canonical) or numeric id
  const post = blogPosts.find(p => p.slug === id || p.id === id)

  if (!post) {
    return (
      <div className="min-h-screen bg-stone-50 pt-32 pb-16 flex items-center justify-center">
        <PageMeta page="not-found" noindex />
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h2 className="text-2xl font-bold text-charcoal mb-4">Article not found</h2>
          <Link 
            to="/blog"
            className="text-wood hover:underline"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <PageMeta
        page="blog"
        title={`${post.title} | Huihuan International`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        image={`https://fixr2026.com${post.imageUrl}`}
      />
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white">
          <div className="container-custom">
            <button 
              onClick={() => navigate('/blog')}
              className="flex items-center space-x-2 mb-6 text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Blog</span>
            </button>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight max-w-4xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm md:text-base">
              <span className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                {post.author}
              </span>
              <span className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="container-custom py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <div 
            className="prose prose-lg prose-stone max-w-none 
            prose-headings:font-bold prose-headings:text-charcoal 
            prose-p:text-gray-700 prose-p:leading-relaxed 
            prose-a:text-wood prose-a:no-underline hover:prose-a:underline
            prose-strong:text-charcoal prose-li:text-gray-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags & Share */}
          <div className="mt-16 pt-8 border-t border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-stone-100 text-gray-600 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-wood transition-colors">
                <Share2 className="w-5 h-5" />
                <span>Share this article</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default BlogDetailPage
