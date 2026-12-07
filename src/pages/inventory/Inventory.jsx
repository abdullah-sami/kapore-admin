import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, deleteProduct } from '../../api/inventory.js'
import SearchInput from '../../components/common/SearchInput.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency } from '../../utils/formatters.js'

export default function InventoryPage() {
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const fetch = (p) => {
    setLoading(true)
    getProducts({ page: p, page_size: 20, search })
      .then(({ data }) => { setProducts(data.results); setCount(data.count) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { setPage(1); fetch(1) }, [search])
  useEffect(() => { fetch(page) }, [page])

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">Products</h1>
        <div className="flex gap-2">
          <Link to="/inventory/categories" className="btn-ghost">Categories</Link>
          <Link to="/inventory/new" className="btn-primary">+ Add Product</Link>
        </div>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Search products…" className="w-72" />

      {loading ? <PageLoader /> : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th><th>Category</th><th>Price</th>
                  <th>Variants</th><th>Status</th><th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {p.images?.[0] && (
                          <img src={p.images[0]} alt={p.name} className="w-9 h-9 rounded-lg object-cover bg-surface-3" />
                        )}
                        <span className="text-white font-medium text-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="text-muted text-sm">{p.category_name}</td>
                    <td className="font-mono text-sm">{formatCurrency(p.base_price)}</td>
                    <td className="text-muted text-sm">{p.variant_count}</td>
                    <td>
                      <span className={`badge ${p.is_active ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>
                        {p.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <Link to={`/inventory/${p.slug}`} className="text-accent text-xs hover:underline">Edit</Link>
                    </td>
                  </tr>
                ))}
                {!products.length && (
                  <tr><td colSpan={6} className="text-center text-muted py-8">No products found</td></tr>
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
