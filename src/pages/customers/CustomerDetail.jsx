import { useParams } from 'react-router-dom'
import { getCustomerDetail, getCustomerOrders } from '../../api/customers.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Badge from '../../components/common/Badge.jsx'
import { formatCurrency, formatDate, formatDateTime } from '../../utils/formatters.js'
import { ORDER_STATUS } from '../../utils/constants.js'
import { Link } from 'react-router-dom'

export default function CustomerDetailPage() {
  const { id } = useParams()
  const { data: customer, loading } = useFetch(() => getCustomerDetail(id), [id])
  const { data: ordersData } = useFetch(() => getCustomerOrders(id), [id])

  if (loading) return <PageLoader />
  if (!customer) return <p className="text-muted">Customer not found.</p>

  return (
    <div className="max-w-3xl space-y-6">
      <div className="page-header">
        <h1 className="page-title">{customer.full_name}</h1>
        <Badge label={customer.is_verified ? 'Verified' : 'Unverified'} colorClass={customer.is_verified ? 'text-success bg-success/10' : 'text-muted bg-surface-3'} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card space-y-3">
          <p className="text-xs text-muted uppercase tracking-wide font-medium">Contact</p>
          <p className="text-white">{customer.email}</p>
          <p className="text-muted font-mono">{customer.phone}</p>
          <p className="text-muted text-xs">Joined {formatDate(customer.created_at)}</p>
        </div>
        {customer.addresses?.length > 0 && (
          <div className="card space-y-2">
            <p className="text-xs text-muted uppercase tracking-wide font-medium">Addresses</p>
            {customer.addresses.map((a) => (
              <div key={a.id} className="text-sm text-white/70">
                <span className="text-accent text-xs capitalize">{a.label}</span>
                {a.is_default && <span className="ml-2 badge text-muted bg-surface-3">Default</span>}
                <p>{a.address_line_1}, {a.city}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <p className="text-sm font-medium text-white mb-4">Order History</p>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr><th>Order</th><th>Total</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {(ordersData?.results || []).map((o) => (
                <tr key={o.id}>
                  <td><Link to={`/orders/${o.id}`} className="text-accent font-mono text-xs hover:underline">{o.order_number}</Link></td>
                  <td className="font-mono">{formatCurrency(o.total)}</td>
                  <td><Badge label={ORDER_STATUS[o.status]?.label} colorClass={ORDER_STATUS[o.status]?.color} /></td>
                  <td className="text-muted text-xs">{formatDate(o.created_at)}</td>
                </tr>
              ))}
              {!ordersData?.results?.length && <tr><td colSpan={4} className="text-center text-muted py-6">No orders yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
