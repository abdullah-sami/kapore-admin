import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardStats } from '../../api/reports.js'
import { getOrders } from '../../api/orders.js'
import StatCard from '../../components/common/StatCard.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency, formatRelative } from '../../utils/formatters.js'
import { ORDER_STATUS } from '../../utils/constants.js'
import Badge from '../../components/common/Badge.jsx'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getDashboardStats(),
      getOrders({ page_size: 8, ordering: '-created_at' }),
    ]).then(([statsRes, ordersRes]) => {
      setStats(statsRes.data)
      setRecentOrders(ordersRes.data.results || [])
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />

  const kpis = [
    { label: "Today's Revenue", value: formatCurrency(stats?.today_revenue), sub: 'vs yesterday', trend: stats?.revenue_trend, trendUp: stats?.revenue_trend_up },
    { label: 'Pending Orders', value: stats?.pending_orders ?? '—', sub: 'needs action' },
    { label: 'Total Customers', value: stats?.total_customers ?? '—', trend: stats?.customer_trend, trendUp: true },
    { label: 'Monthly Revenue', value: formatCurrency(stats?.month_revenue), sub: 'this month' },
  ]

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="card lg:col-span-2">
          <p className="text-sm font-medium text-white mb-4">Revenue — Last 30 Days</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={stats?.revenue_chart || []}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e8a04b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#e8a04b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6b6b6b' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b6b6b' }} tickLine={false} axisLine={false} tickFormatter={(v) => `৳${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: '#1e1e1e', border: '1px solid #2e2e2e', borderRadius: 8, fontSize: 12 }}
                formatter={(v) => [formatCurrency(v), 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#e8a04b" strokeWidth={2} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Breakdown */}
        <div className="card">
          <p className="text-sm font-medium text-white mb-4">Order Status</p>
          <ul className="space-y-3">
            {Object.entries(ORDER_STATUS).map(([key, { label, color }]) => (
              <li key={key} className="flex items-center justify-between">
                <Badge label={label} colorClass={color} />
                <span className="font-mono text-sm text-white/70">
                  {stats?.order_counts?.[key] ?? 0}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-white">Recent Orders</p>
          <Link to="/orders/all" className="text-xs text-accent hover:text-accent-light transition-colors">
            View all →
          </Link>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const s = ORDER_STATUS[order.status]
                return (
                  <tr key={order.id}>
                    <td>
                      <Link to={`/orders/${order.id}`} className="text-accent hover:underline font-mono text-xs">
                        {order.order_number}
                      </Link>
                    </td>
                    <td className="text-white/70">{order.customer_name}</td>
                    <td className="font-mono">{formatCurrency(order.total)}</td>
                    <td><Badge label={s?.label} colorClass={s?.color} /></td>
                    <td className="text-muted text-xs">{formatRelative(order.created_at)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
