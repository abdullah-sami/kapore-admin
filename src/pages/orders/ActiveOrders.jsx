import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getOrders, updateOrderStatus } from '../../api/orders.js'
import Badge from '../../components/common/Badge.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency, formatDateTime } from '../../utils/formatters.js'
import { ORDER_STATUS } from '../../utils/constants.js'

const ACTIVE_STATUSES = ['pending', 'confirmed', 'processing', 'shipped']

export default function ActiveOrdersPage() {
  const [orders, setOrders] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')

  const fetch = (p = page) => {
    setLoading(true)
    getOrders({
      status: statusFilter || ACTIVE_STATUSES.join(','),
      page: p,
      page_size: 20,
      ordering: 'created_at',
    })
      .then(({ data }) => {
        setOrders(data.results)
        setCount(data.count)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetch(1); setPage(1) }, [statusFilter])
  useEffect(() => { fetch(page) }, [page])

  const handleStatusChange = async (orderId, newStatus) => {
    await updateOrderStatus(orderId, newStatus)
    fetch(page)
  }

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">Active Orders</h1>
        <Link to="/orders/create" className="btn-primary">+ Create Order</Link>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {['', ...ACTIVE_STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              statusFilter === s
                ? 'bg-accent text-surface'
                : 'bg-surface-2 text-muted hover:text-white border border-border'
            }`}
          >
            {s ? ORDER_STATUS[s]?.label : 'All Active'}
          </button>
        ))}
      </div>

      {loading ? (
        <PageLoader />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Placed At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const s = ORDER_STATUS[order.status]
                  return (
                    <tr key={order.id}>
                      <td>
                        <Link to={`/orders/${order.id}`} className="text-accent hover:underline font-mono text-xs">
                          {order.order_number}
                        </Link>
                      </td>
                      <td>{order.customer_name}</td>
                      <td className="text-muted">{order.item_count}</td>
                      <td className="font-mono">{formatCurrency(order.total)}</td>
                      <td className="text-muted text-xs capitalize">{order.payment_method}</td>
                      <td><Badge label={s?.label} colorClass={s?.color} /></td>
                      <td className="text-muted text-xs whitespace-nowrap">{formatDateTime(order.created_at)}</td>
                      <td>
                        <select
                          className="bg-surface-3 border border-border rounded text-xs text-white px-2 py-1 focus:outline-none focus:border-accent"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        >
                          {Object.entries(ORDER_STATUS).map(([key, { label }]) => (
                            <option key={key} value={key}>{label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  )
                })}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center text-muted py-8">No active orders</td>
                  </tr>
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
