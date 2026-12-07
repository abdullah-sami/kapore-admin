import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createOrder } from '../../api/orders.js'
import { getProducts } from '../../api/inventory.js'
import { getCustomers } from '../../api/customers.js'

export default function CreateOrderPage() {
  const navigate = useNavigate()
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    customer: '',
    payment_method: 'cod',
    notes: '',
    items: [{ variant_id: '', quantity: 1 }],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    getCustomers({ page_size: 100 }).then(({ data }) => setCustomers(data.results))
    getProducts({ page_size: 100, is_active: true }).then(({ data }) => setProducts(data.results))
  }, [])

  const addItem = () =>
    setForm((f) => ({ ...f, items: [...f.items, { variant_id: '', quantity: 1 }] }))

  const removeItem = (i) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }))

  const updateItem = (i, field, value) =>
    setForm((f) => {
      const items = [...f.items]
      items[i] = { ...items[i], [field]: value }
      return { ...f, items }
    })

  const handleSubmit = async () => {
    setError(null)
    setLoading(true)
    try {
      const { data } = await createOrder(form)
      navigate(`/orders/${data.id}`)
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to create order.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="page-header">
        <h1 className="page-title">Create Order</h1>
      </div>

      <div className="card space-y-5">
        <div>
          <label className="label">Customer</label>
          <select className="input" value={form.customer} onChange={(e) => setForm((f) => ({ ...f, customer: e.target.value }))}>
            <option value="">Select customer…</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.full_name} — {c.phone}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Payment Method</label>
          <select className="input" value={form.payment_method} onChange={(e) => setForm((f) => ({ ...f, payment_method: e.target.value }))}>
            <option value="cod">Cash on Delivery</option>
            <option value="bkash">bKash</option>
            <option value="nagad">Nagad</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label mb-0">Items</label>
            <button className="btn-ghost text-xs py-1" onClick={addItem}>+ Add Item</button>
          </div>
          <div className="space-y-2">
            {form.items.map((item, i) => (
              <div key={i} className="flex gap-2 items-center">
                <select
                  className="input flex-1"
                  value={item.variant_id}
                  onChange={(e) => updateItem(i, 'variant_id', e.target.value)}
                >
                  <option value="">Select product/variant…</option>
                  {products.map((p) =>
                    p.variants?.map((v) => (
                      <option key={v.id} value={v.id}>{p.name} — {v.label}</option>
                    ))
                  )}
                </select>
                <input
                  type="number" min="1"
                  className="input w-20"
                  value={item.quantity}
                  onChange={(e) => updateItem(i, 'quantity', parseInt(e.target.value))}
                />
                {form.items.length > 1 && (
                  <button className="text-danger hover:text-danger/70 text-xl" onClick={() => removeItem(i)}>×</button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Notes (optional)</label>
          <textarea
            className="input resize-none"
            rows={3}
            placeholder="Internal notes…"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          />
        </div>

        {error && <p className="text-danger text-sm">{error}</p>}

        <div className="flex gap-3 justify-end">
          <button className="btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating…' : 'Create Order'}
          </button>
        </div>
      </div>
    </div>
  )
}
