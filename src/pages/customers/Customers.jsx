import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getCustomers } from '../../api/customers.js'
import SearchInput from '../../components/common/SearchInput.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatDate } from '../../utils/formatters.js'

export default function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const fetch = (p) => {
    setLoading(true)
    getCustomers({ page: p, page_size: 20, search })
      .then(({ data }) => { setCustomers(data.results); setCount(data.count) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { setPage(1); fetch(1) }, [search])
  useEffect(() => { fetch(page) }, [page])

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">Customers</h1>
        <span className="text-muted text-sm">{count} total</span>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Name, email or phone…" className="w-72" />

      {loading ? <PageLoader /> : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Verified</th><th>Joined</th><th></th></tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        {c.avatar_url
                          ? <img src={c.avatar_url} className="w-7 h-7 rounded-full object-cover" alt="" />
                          : <div className="w-7 h-7 rounded-full bg-surface-3 flex items-center justify-center text-xs text-muted">{c.full_name?.[0]}</div>
                        }
                        <span className="text-white text-sm">{c.full_name}</span>
                      </div>
                    </td>
                    <td className="text-muted text-sm">{c.email}</td>
                    <td className="font-mono text-sm text-muted">{c.phone}</td>
                    <td><span className={`badge ${c.is_verified ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>{c.is_verified ? 'Yes' : 'No'}</span></td>
                    <td className="text-muted text-xs">{formatDate(c.created_at)}</td>
                    <td><Link to={`/customers/${c.id}`} className="text-accent text-xs hover:underline">View</Link></td>
                  </tr>
                ))}
                {!customers.length && <tr><td colSpan={6} className="text-center text-muted py-8">No customers found</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination page={page} count={count} pageSize={20} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
