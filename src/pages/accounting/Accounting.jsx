import { Link } from 'react-router-dom'

const TILES = [
  { to: '/accounting/journal', label: 'Journal Entries', desc: 'View, create and post journal entries.' },
  { to: '/accounting/accounts', label: 'Chart of Accounts', desc: 'Manage the full chart of accounts.' },
  { to: '/reports/balance-sheet', label: 'Balance Sheet', desc: 'Assets, liabilities and equity.' },
  { to: '/reports/profit-loss', label: 'Profit & Loss', desc: 'Revenue and expense report.' },
  { to: '/reports/trial-balance', label: 'Trial Balance', desc: 'Verify books are balanced.' },
]

export default function AccountingPage() {
  return (
    <div className="space-y-6">
      <h1 className="page-title">Accounting</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TILES.map(({ to, label, desc }) => (
          <Link key={to} to={to} className="card hover:border-accent/50 transition-colors group">
            <p className="font-medium text-white group-hover:text-accent transition-colors">{label}</p>
            <p className="text-sm text-muted mt-1">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
