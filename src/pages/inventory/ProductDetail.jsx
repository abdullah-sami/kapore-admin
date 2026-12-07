import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductBySlug, updateProduct, createVariant, updateVariant, deleteVariant } from '../../api/inventory.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import ImageUpload from '../../components/common/ImageUpload.jsx'
import { formatCurrency } from '../../utils/formatters.js'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { data: product, loading, refetch } = useFetch(() => getProductBySlug(slug), [slug])
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(null)

  // Initialise form once data loaded
  if (product && !form) {
    setForm({
      name: product.name,
      description: product.description,
      base_price: product.base_price,
      is_active: product.is_active,
      image_urls: product.images || [],
    })
  }

  const save = async () => {
    setSaving(true)
    try { await updateProduct(product.id, form); refetch() }
    finally { setSaving(false) }
  }

  const handleImageUpload = (url) => {
    setForm((f) => ({ ...f, image_urls: [...f.image_urls, url] }))
  }

  if (loading) return <PageLoader />
  if (!product) return <p className="text-muted">Product not found.</p>

  return (
    <div className="max-w-3xl space-y-6">
      <div className="page-header">
        <h1 className="page-title">{product.name}</h1>
        <button className="btn-primary" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>

      {form && (
        <div className="card space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Name</label>
              <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="label">Base Price (৳)</label>
              <input type="number" className="input" value={form.base_price} onChange={(e) => setForm((f) => ({ ...f, base_price: e.target.value }))} />
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea className="input resize-none" rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="active" checked={form.is_active} onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))} className="accent-[#e8a04b]" />
            <label htmlFor="active" className="text-sm text-white">Active (visible in store)</label>
          </div>

          <div>
            <label className="label">Add Image</label>
            <ImageUpload folder="kapore/products" onUpload={handleImageUpload} />
            {form.image_urls.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {form.image_urls.map((url, i) => (
                  <div key={i} className="relative group">
                    <img src={url} className="w-20 h-20 rounded-lg object-cover border border-border" />
                    <button
                      className="absolute top-1 right-1 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => setForm((f) => ({ ...f, image_urls: f.image_urls.filter((_, idx) => idx !== i) }))}
                    >×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Variants */}
      <div className="card">
        <p className="text-sm font-medium text-white mb-4">Variants & Stock</p>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr><th>Label</th><th>SKU</th><th>Price</th><th>Stock</th><th>Status</th></tr>
            </thead>
            <tbody>
              {product.variants?.map((v) => (
                <tr key={v.id}>
                  <td>{v.label}</td>
                  <td className="font-mono text-xs text-muted">{v.sku}</td>
                  <td className="font-mono">{formatCurrency(v.price)}</td>
                  <td className={v.stock_quantity <= 5 ? 'text-danger font-mono' : 'font-mono text-white/70'}>{v.stock_quantity}</td>
                  <td><span className={`badge ${v.is_active ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>{v.is_active ? 'Active' : 'Off'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
