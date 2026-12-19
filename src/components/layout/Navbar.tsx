import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, FileText, UserCheck, Settings, LogOut } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/editor', label: 'Certificate Editor', icon: FileText },
  { href: '/editor', label: 'New Certificate', icon: UserCheck },
]

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-premium-line z-50">
      <div className="flex items-center justify-between px-6 h-full">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center text-white font-bold text-lg">
            J
          </div>
          <span className="font-serif text-xl font-bold text-premium-ink tracking-tight">
            Reviewer<span className="text-brand-600">Cert</span>
          </span>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <span className="hidden sm:block text-sm text-premium-muted">
            Reviewer Certificate System
          </span>
          <Link to="/" className="text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors">
            Sign out <LogOut className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </nav>
  )
}

export const Sidebar = () => {
  const location = useLocation()

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-premium-line z-40">
      <div className="p-6">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 shadow-sm'
                    : 'text-premium-muted hover:bg-premium-dark/5 hover:text-premium-ink'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="mt-8 pt-6 border-t border-premium-line">
          <p className="text-xs font-semibold text-premium-muted tracking-wider uppercase mb-3">
            Account
          </p>
          <Link
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-premium-muted hover:bg-premium-dark/5 hover:text-premium-ink transition-colors"
          >
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </div>
      </div>
    </aside>
  )
}
