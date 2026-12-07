import clsx from 'clsx'

export default function StatCard({ label, value, sub, trend, trendUp }) {
  return (
    <div className="stat-card">
      <p className="text-xs text-muted uppercase tracking-wide font-medium">{label}</p>
      <p className="font-display text-2xl font-bold text-white">{value}</p>
      {(sub || trend) && (
        <div className="flex items-center gap-2 mt-1">
          {sub && <span className="text-xs text-muted">{sub}</span>}
          {trend && (
            <span
              className={clsx(
                'text-xs font-medium',
                trendUp ? 'text-success' : 'text-danger',
              )}
            >
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
