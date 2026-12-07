import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const TITLES = {
  '/': 'Dashboard',
  '/orders': 'Active Orders',
  '/orders/all': 'All Orders',
  '/orders/create': 'Create Order',
  '/inventory': 'Products',
  '/inventory/categories': 'Categories',
  '/customers': 'Customers',
  '/finance': 'Finance',
  '/accounting': 'Accounting',
  '/accounting/journal': 'Journal Entries',
  '/accounting/accounts': 'Chart of Accounts',
  '/reports': 'Reports',
  '/reports/balance-sheet': 'Balance Sheet',
  '/reports/profit-loss': 'Profit & Loss',
  '/reports/trial-balance': 'Trial Balance',
  '/staff': 'Staff Management',
}

export default function Topbar() {
  const { pathname } = useLocation()
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  const title = TITLES[pathname] || 'Kapore Admin'

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="h-14 border-b border-border bg-surface-1 flex items-center justify-between px-6 shrink-0">
      <h1 className="font-display text-base font-semibold text-white">{title}</h1>

      <div className="flex items-center gap-4">
        <span className="text-xs text-muted hidden sm:block">
          {new Date().toLocaleDateString('en-BD', { weekday: 'short', day: 'numeric', month: 'short' })}
        </span>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-accent text-xs font-bold uppercase">
              {admin?.full_name?.[0] || 'A'}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-muted hover:text-danger transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}