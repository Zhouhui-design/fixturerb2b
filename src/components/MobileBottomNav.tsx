import { useNavigate, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, FileText, MessageSquare, User } from 'lucide-react'

const MobileBottomNav = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: ShoppingBag, label: 'Products', path: '/products' },
    { icon: FileText, label: 'Blog', path: '/blog' },
    { icon: MessageSquare, label: 'Contact', path: '/contact' },
    { icon: User, label: 'About', path: '/about' }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg lg:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center px-3 py-1 transition-colors ${
                isActive ? 'text-gold' : 'text-gray-500 hover:text-charcoal'
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-[2.5px]' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileBottomNav
