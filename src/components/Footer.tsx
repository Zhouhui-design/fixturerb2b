import { useNavigate } from 'react-router-dom'
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, MessageCircle, Send } from 'lucide-react'
import { siteConfig } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { openLarkChat } from '../utils/larkHelper'

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z"/>
  </svg>
)

// YouTube icon component
const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

// Facebook icon component
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

// Skype icon component
const SkypeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.84 13.58c-.28.28-.66.44-1.07.44h-1.29c-.41 0-.79-.16-1.07-.44l-1.41-1.41c-.28-.28-.44-.66-.44-1.07v-1.29c0-.41.16-.79.44-1.07l1.41-1.41c.28-.28.66-.44 1.07-.44h1.29c.41 0 .79.16 1.07.44l1.41 1.41c.28.28.44.66.44 1.07v1.29c0 .41-.16.79-.44 1.07l-1.41 1.41zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"/>
  </svg>
)

// Custom icons for chat platforms
const LarkIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6z"/>
  </svg>
)

// TODO: Add more chat platform icons here as needed
// Example WhatsApp icon, Telegram icon, Line icon, etc.
// Copy the pattern below and customize for each platform:
// const PlatformIcon = () => (
//   <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
//     {/* Add platform SVG path */}
//   </svg>
// )

const Footer = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const quickLinks = [
    { label: t.nav.solutions, path: '/#solutions' },
    { label: t.nav.products, path: '/products' },
    { label: t.nav.cases, path: '/cases' },
    { label: 'Blog', path: '/blog' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.contact, path: '/contact' }
  ]

  return (
    <footer className="bg-gradient-to-b from-charcoal to-charcoal-light text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Logo & Description */}
          <div className="space-y-6">
            <div className="text-3xl font-bold tracking-tight inline-block cursor-pointer group" onClick={() => navigate('/')}>
              Huihuan<span className="text-wood group-hover:text-white transition-colors duration-300"> International</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex space-x-3">
              {[
                { icon: TikTokIcon, href: siteConfig.social.tiktok, label: 'TikTok' },
                { icon: YouTubeIcon, href: siteConfig.social.youtube, label: 'YouTube' },
                { icon: Twitter, href: siteConfig.social.twitter, label: 'X (Twitter)' },
                { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
                { icon: FacebookIcon, href: siteConfig.social.facebook, label: 'Facebook' },
                // LinkedIn hidden due to account restrictions
                // { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-wood transition-colors duration-300"
                  title={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              {t.footer.quickLinks}
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-wood" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => {
                      if (link.path.startsWith('/#')) {
                        const [pathname, hash] = link.path.split('#')
                        navigate(pathname || '/')
                        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 100)
                      } else {
                        navigate(link.path)
                      }
                    }}
                    className="text-white/70 hover:text-wood transition-colors duration-200 text-sm text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/downloads/Ma-Steel-Architectural-Prepainted-Steel-2026.pdf"
                  download="Ma-Steel-Architectural-Prepainted-Steel-2026.pdf"
                  className="text-white/70 hover:text-wood transition-colors duration-200 text-sm text-left"
                >
                  {t.nav.resources} · Catalog PDF
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              {t.footer.contactUs}
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-wood" />
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors duration-200">
                <Mail className="w-5 h-5 text-wood mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors duration-200">
                <Phone className="w-5 h-5 text-wood mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors duration-200">
                <MapPin className="w-5 h-5 text-wood mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">{t.contact.companyAddress || 'Registered Business Address, China'}</span>
              </li>
            </ul>

            {/* Chat Platform Icons */}
            <div className="mt-8">
              <p className="text-white/70 text-sm mb-4 font-medium">{t.contact.connectTitle}</p>
              <div className="flex space-x-3">
                {[
                  { icon: MessageCircle, href: siteConfig.contact.chatSystem, label: 'Chat System', onClick: undefined },
                  { icon: Send, href: 'https://t.me/sardenesy', label: 'Telegram', onClick: undefined },
                  { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn', onClick: undefined },
                  { icon: LarkIcon, href: '#', label: 'Lark', onClick: openLarkChat }
                  // TODO: Add more chat platforms here as needed (WhatsApp, Telegram, Line, etc.)
                  // Example: { icon: WhatsAppIcon, href: '#', label: 'WhatsApp', onClick: openWhatsAppChat }
                  // Example: { icon: TelegramIcon, href: '#', label: 'Telegram', onClick: openTelegramChat }
                ].map((platform) => (
                  <a
                    key={platform.label}
                    href={platform.href}
                    onClick={(e) => {
                      if (platform.onClick) {
                        e.preventDefault()
                        platform.onClick()
                      }
                    }}
                    className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center hover:bg-wood transition-colors duration-300"
                    title={platform.label}
                  >
                    <platform.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              {t.footer.newsletter}
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-wood" />
            </h3>
            <p className="text-white/70 text-sm mb-4 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t.footer.yourEmail}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-wood focus:ring-2 focus:ring-wood/20 transition-all duration-300"
              />
              <button
                type="submit"
                className="w-full px-4 py-3 bg-wood text-white rounded-lg font-medium hover:bg-wood-light hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                {t.footer.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/50 text-sm">
              © 2026 Huihuan International (Taizhou Huihuan International Trading Co., Ltd.). All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <div className="flex space-x-6">
                <button onClick={() => navigate('/privacy')} className="text-white/50 hover:text-white/80 text-sm transition-colors hover:underline">
                  {t.footer.privacyPolicy}
                </button>
                <button onClick={() => navigate('/terms')} className="text-white/50 hover:text-white/80 text-sm transition-colors hover:underline">
                  {t.footer.termsOfService}
                </button>
              </div>
              {/* Friend Links */}
              <div className="flex items-center space-x-2 text-white/50 text-sm">
                <span>Links:</span>
                <a 
                  href="https://www.chinahuib2b.top" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-wood transition-colors duration-200 hover:underline"
                  title="China Hui B2B - Professional Trade Show Platform"
                >
                  China Hui B2B
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
