import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getOrders } from '../../api/orders.js'
import Badge from '../../components/common/Badge.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import SearchInput from '../../components/common/SearchInput.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency, formatDateTime } from '../../utils/formatters.js'
import { ORDER_STATUS, PAYMENT_STATUS } from '../../utils/constants.js'

export default function AllOrdersPage() {
  const [orders, setOrders] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  const fetch = (p) => {
    setLoading(true)
    getOrders({ page: p, page_size: 20, search, status: statusFilter, ordering: '-created_at' })
      .then(({ data }) => { setOrders(data.results); setCount(data.count) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { setPage(1); fetch(1) }, [search, statusFilter])
  useEffect(() => { fetch(page) }, [page])

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">All Orders</h1>
      </div>

      <div className="flex gap-3 flex-wrap">
        <SearchInput value={search} onChange={setSearch} placeholder="Order # or customer…" className="w-64" />
        <select
          className="input w-40"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {Object.entries(ORDER_STATUS).map(([k, { label }]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <PageLoader />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order</th><th>Customer</th><th>Total</th>
                  <th>Payment</th><th>Status</th><th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <Link to={`/orders/${o.id}`} className="text-accent hover:underline font-mono text-xs">
                        {o.order_number}
                      </Link>
                    </td>
                    <td>{o.customer_name}</td>
                    <td className="font-mono">{formatCurrency(o.total)}</td>
                    <td className="text-muted text-xs capitalize">{o.payment_method}</td>
                    <td><Badge label={ORDER_STATUS[o.status]?.label} colorClass={ORDER_STATUS[o.status]?.color} /></td>
                    <td className="text-muted text-xs">{formatDateTime(o.created_at)}</td>
                  </tr>
                ))}
                {!orders.length && (
                  <tr><td colSpan={6} className="text-center text-muted py-8">No orders found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <Pagination page={page} count={count} pageSize={20} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
