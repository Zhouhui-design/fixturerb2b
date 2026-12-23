import { useNavigate } from 'react-router-dom'
import { Calendar, User, Clock, ArrowRight } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'
import PageMeta from '../components/seo/PageMeta'
import { useLanguage } from '../contexts/LanguageContext'

const BlogPage = () => {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const subtitles: Record<string, string> = {
    en: 'Practical buying guides for prepainted and color-coated steel: substrate and coating selection, specifications, quotation checks, inspection and export.',
    zh: '预涂与彩涂钢实用采购指南：基板与涂层选择、规格确认、报价核对、检验和出口。',
    ru: 'Практические руководства по стали с преднанесённым и цветным покрытием: выбор основы и покрытия, спецификации, проверка предложений, инспекция и экспорт.',
    es: 'Guías prácticas de compra de acero prepintado y lacado: sustrato, recubrimiento, especificaciones, ofertas, inspección y exportación.',
    fr: 'Guides d’achat pratique pour l’acier prélaqué et coloré : support, revêtement, spécifications, devis, inspection et exportation.',
    de: 'Praktische Kaufratgeber für vorbeschichteten und farbbeschichteten Stahl: Substrat, Beschichtung, Spezifikationen, Angebote, Inspektion und Export.',
    ja: 'プレペイント鋼・カラー鋼板の実践的な購入ガイド。基材と塗装の選定、仕様、見積確認、検査、輸出。',
    ko: '선도장 및 컬러 코팅 강재 실무 구매 가이드: 소재와 코팅 선택, 사양, 견적 검토, 검사 및 수출.',
    ar: 'أدلة شراء عملية للصلب المطلي مسبقًا والملون: اختيار الركيزة والطلاء والمواصفات ومراجعة العروض والفحص والتصدير.',
    pt: 'Guias práticos de compra de aço pré-pintado e revestido: substrato, acabamento, especificações, cotações, inspeção e exportação.'
  }

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <PageMeta page="blog" />
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Huihuan Insights
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {subtitles[language] || subtitles.en}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={() => navigate(`/blog/${post.slug}`)}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="px-3 py-1 bg-wood/10 text-wood rounded-full font-medium">
                    {post.category}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                
                <h2 className="text-2xl font-bold text-charcoal mb-3 group-hover:text-wood transition-colors line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  <span className="text-wood font-medium flex items-center group-hover:translate-x-1 transition-transform">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BlogPage
