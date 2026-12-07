import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import clsx from 'clsx'

const NAV = [
  {
    group: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', end: true, icon: GridIcon },
    ],
  },
  {
    group: 'Orders',
    items: [
      { to: '/orders', label: 'Active Orders', icon: PackageIcon },
      { to: '/orders/all', label: 'All Orders', icon: ListIcon },
      { to: '/orders/create', label: 'Create Order', icon: PlusCircleIcon },
    ],
  },
  {
    group: 'Catalog',
    items: [
      { to: '/inventory', label: 'Products', icon: BoxIcon },
      { to: '/inventory/categories', label: 'Categories', icon: TagIcon },
    ],
  },
  {
    group: 'People',
    items: [
      { to: '/customers', label: 'Customers', icon: UsersIcon },
      { to: '/staff', label: 'Staff', icon: UserCheckIcon, roles: ['superadmin', 'manager'] },
    ],
  },
  {
    group: 'Finance',
    items: [
      { to: '/finance', label: 'Finance', icon: CreditCardIcon },
      { to: '/accounting/journal', label: 'Journal Entries', icon: BookOpenIcon },
      { to: '/accounting/accounts', label: 'Chart of Accounts', icon: LayersIcon },
    ],
  },
  {
    group: 'Analytics',
    items: [
      { to: '/reports', label: 'Reports', icon: BarChartIcon },
      { to: '/reports/balance-sheet', label: 'Balance Sheet', icon: ScaleIcon },
      { to: '/reports/profit-loss', label: 'Profit & Loss', icon: TrendingUpIcon },
    ],
  },
]

export default function Sidebar() {
  const { admin } = useAuth()

  return (
    <aside className="w-60 shrink-0 flex flex-col bg-surface-1 border-r border-border overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <span className="font-display text-xl font-bold text-gradient tracking-tight">
          Kapore
        </span>
        <span className="block text-[10px] text-muted uppercase tracking-widest mt-0.5">
          Storehouse
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-5">
        {NAV.map(({ group, items }) => {
          const visible = items.filter(
            (item) => !item.roles || item.roles.includes(admin?.role),
          )
          if (!visible.length) return null
          return (
            <div key={group}>
              <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-surface-4">
                {group}
              </p>
              <ul className="space-y-0.5">
                {visible.map(({ to, label, icon: Icon, end }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        clsx('sidebar-link', isActive && 'active')
                      }
                    >
                      <Icon size={15} className="link-icon shrink-0" />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </nav>

      {/* Admin badge */}
      {admin && (
        <div className="px-4 py-4 border-t border-border">
          <p className="text-xs font-medium text-white truncate">{admin.full_name}</p>
          <p className="text-[11px] text-muted capitalize">{admin.role}</p>
        </div>
      )}
    </aside>
  )
}

// ─── Inline icon components (stroke-based, 16px grid) ─────────────────────────

function GridIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="9" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  )
}
function PackageIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M13 10.5v-5L8 3 3 5.5v5L8 13l5-2.5Z" />
      <path d="M8 13V8M3 5.5l5 2.5 5-2.5" />
    </svg>
  )
}
function ListIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
      <line x1="3" y1="4" x2="13" y2="4" />
      <line x1="3" y1="8" x2="13" y2="8" />
      <line x1="3" y1="12" x2="13" y2="12" />
    </svg>
  )
}
function PlusCircleIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
      <circle cx="8" cy="8" r="6" />
      <line x1="8" y1="5" x2="8" y2="11" />
      <line x1="5" y1="8" x2="11" y2="8" />
    </svg>
  )
}
function BoxIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M13.5 5.5v5a1 1 0 01-.6.9l-4.5 2a1 1 0 01-.8 0l-4.5-2a1 1 0 01-.6-.9v-5a1 1 0 01.6-.9l4.5-2a1 1 0 01.8 0l4.5 2a1 1 0 01.6.9Z" />
      <path d="M2.5 5.5L8 8l5.5-2.5M8 8v7.5" />
    </svg>
  )
}
function TagIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 2H14V7L8.5 12.5a1.5 1.5 0 01-2.1 0L2 8a1.5 1.5 0 010-2.1L7.5 0" />
      <circle cx="11.5" cy="4.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function UsersIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="6" cy="5" r="2.5" />
      <path d="M1 14c0-2.8 2.2-5 5-5s5 2.2 5 5" />
      <path d="M11 7.5a2.5 2.5 0 100-5" />
      <path d="M13.5 14a5 5 0 00-2.5-4.3" />
    </svg>
  )
}
function UserCheckIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="6" cy="5" r="2.5" />
      <path d="M1 14c0-2.8 2.2-5 5-5s5 2.2 5 5" />
      <path d="M10.5 10l1.5 1.5L14 9" />
    </svg>
  )
}
function CreditCardIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="1" y="3.5" width="14" height="9" rx="1.5" />
      <line x1="1" y1="7" x2="15" y2="7" />
      <line x1="4" y1="10.5" x2="6" y2="10.5" />
    </svg>
  )
}
function BookOpenIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 13.5S5.5 12 2 12.5V3.5C5.5 3 8 4.5 8 4.5S10.5 3 14 3.5v9c-3.5-.5-6 1-6 1Z" />
      <line x1="8" y1="4.5" x2="8" y2="13.5" />
    </svg>
  )
}
function LayersIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1.5 6L8 9.5 14.5 6 8 2.5z" />
      <path d="M1.5 10L8 13.5 14.5 10" />
    </svg>
  )
}
function BarChartIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="9" width="3" height="5" rx="0.5" />
      <rect x="6.5" y="5" width="3" height="9" rx="0.5" />
      <rect x="11" y="2" width="3" height="12" rx="0.5" />
    </svg>
  )
}
function ScaleIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="8" y1="2" x2="8" y2="14" />
      <path d="M4 14h8" />
      <path d="M2 5l2 4H0L2 5Z" />
      <path d="M14 5l2 4h-4l2-4Z" />
      <line x1="2" y1="5" x2="14" y2="5" />
    </svg>
  )
}
function TrendingUpIcon({ size = 16, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="1,11 6,6 9,9 15,3" />
      <polyline points="11,3 15,3 15,7" />
    </svg>
  )
}