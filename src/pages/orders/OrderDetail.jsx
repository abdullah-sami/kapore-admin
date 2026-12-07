import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getOrderDetail, updateOrderStatus, verifyPayment, rejectPayment, refundOrder } from '../../api/orders.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Badge from '../../components/common/Badge.jsx'
import { formatCurrency, formatDateTime } from '../../utils/formatters.js'
import { ORDER_STATUS, PAYMENT_STATUS } from '../../utils/constants.js'

export default function OrderDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: order, loading, refetch } = useFetch(() => getOrderDetail(id), [id])
  const [actionLoading, setActionLoading] = useState(false)

  const doAction = async (fn) => {
    setActionLoading(true)
    try { await fn(); refetch() }
    finally { setActionLoading(false) }
  }

  if (loading) return <PageLoader />
  if (!order) return <p className="text-muted">Order not found.</p>

  const orderStatus = ORDER_STATUS[order.status]
  const payStatus = PAYMENT_STATUS[order.payment?.status]

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="page-header">
        <div>
          <h1 className="page-title font-mono">{order.order_number}</h1>
          <p className="text-muted text-sm mt-0.5">{formatDateTime(order.created_at)}</p>
        </div>
        <div className="flex gap-2">
          <Badge label={orderStatus?.label} colorClass={orderStatus?.color} />
          {order.payment && <Badge label={payStatus?.label} colorClass={payStatus?.color} />}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Customer & Address */}
        <div className="card space-y-3">
          <p className="text-xs text-muted uppercase tracking-wide font-medium">Customer</p>
          <p className="text-white font-medium">{order.customer_name}</p>
          <p className="text-muted text-sm">{order.customer_phone}</p>
          {order.shipping_address && (
            <div className="text-sm text-white/70 border-t border-border pt-3 space-y-0.5">
              <p>{order.shipping_address.address_line_1}</p>
              {order.shipping_address.address_line_2 && <p>{order.shipping_address.address_line_2}</p>}
              <p>{order.shipping_address.city}, {order.shipping_address.district}</p>
            </div>
          )}
        </div>

        {/* Payment */}
        <div className="card space-y-3">
          <p className="text-xs text-muted uppercase tracking-wide font-medium">Payment</p>
          <p className="text-white capitalize">{order.payment_method}</p>
          <p className="font-mono text-accent text-lg">{formatCurrency(order.total)}</p>
          {order.payment?.transaction_id && (
            <p className="text-xs text-muted font-mono">TXN: {order.payment.transaction_id}</p>
          )}
          <div className="flex gap-2 pt-1">
            {order.payment?.status === 'submitted' && (
              <>
                <button className="btn-primary text-xs py-1.5" disabled={actionLoading} onClick={() => doAction(() => verifyPayment(id))}>
                  Verify Payment
                </button>
                <button className="btn-danger text-xs py-1.5" disabled={actionLoading} onClick={() => doAction(() => rejectPayment(id))}>
                  Reject
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="card">
        <p className="text-xs text-muted uppercase tracking-wide font-medium mb-4">Items</p>
        <div className="space-y-3">
          {order.items?.map((item) => (
            <div key={item.id} className="flex items-center gap-4 pb-3 border-b border-border/50 last:border-0 last:pb-0">
              {item.image_url && (
                <img src={item.image_url} alt={item.product_name} className="w-12 h-12 rounded-lg object-cover bg-surface-3" />
              )}
              <div className="flex-1">
                <p className="text-white text-sm">{item.product_name}</p>
                <p className="text-muted text-xs">{item.variant_label}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-mono">{formatCurrency(item.subtotal)}</p>
                <p className="text-xs text-muted">×{item.quantity} @ {formatCurrency(item.unit_price)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-4 pt-4 flex justify-between">
          <span className="text-muted text-sm">Total</span>
          <span className="font-mono font-semibold text-white">{formatCurrency(order.total)}</span>
        </div>
      </div>

      {/* Status Update */}
      <div className="card flex items-center gap-4">
        <p className="text-sm text-muted">Update Status:</p>
        <select
          className="input w-48"
          value={order.status}
          onChange={(e) => doAction(() => updateOrderStatus(id, e.target.value))}
          disabled={actionLoading}
        >
          {Object.entries(ORDER_STATUS).map(([k, { label }]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
