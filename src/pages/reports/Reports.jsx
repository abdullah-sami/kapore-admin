import { Link } from 'react-router-dom'

const TILES = [
  { to: '/reports/balance-sheet', label: 'Balance Sheet', desc: 'Total assets, liabilities and equity as of a date.' },
  { to: '/reports/profit-loss', label: 'Profit & Loss', desc: 'Revenue vs expenses over a period.' },
  { to: '/reports/trial-balance', label: 'Trial Balance', desc: 'Verify all accounts are balanced.' },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="page-title">Reports & Statements</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        {TILES.map(({ to, label, desc }) => (
          <Link key={to} to={to} className="card hover:border-accent/50 transition-colors group">
            <p className="font-display font-semibold text-white group-hover:text-accent transition-colors">{label}</p>
            <p className="text-sm text-muted mt-1">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
