import { useState } from 'react'
import { getBalanceSheet } from '../../api/accounting.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency } from '../../utils/formatters.js'

function AccountGroup({ title, data }) {
  if (!data) return null
  return (
    <div className="mb-6">
      <p className="text-xs text-muted uppercase tracking-widest font-semibold mb-2">{title}</p>
      <table className="data-table">
        <tbody>
          {data.accounts.map((a) => (
            <tr key={a.code}>
              <td className="font-mono text-xs text-muted w-16">{a.code}</td>
              <td>{a.name}</td>
              <td className="text-right font-mono">{formatCurrency(a.balance)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-border">
            <td colSpan={2} className="px-4 py-2 text-xs font-semibold text-white">Total {title}</td>
            <td className="px-4 py-2 text-right font-mono font-bold text-accent">{formatCurrency(data.total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default function BalanceSheetPage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetched, setFetched] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try { const r = await getBalanceSheet(date); setData(r.data); setFetched(true) }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="page-header">
        <h1 className="page-title">Balance Sheet</h1>
      </div>

      <div className="flex gap-3 items-end">
        <div>
          <label className="label">As of Date</label>
          <input type="date" className="input w-48" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={fetch} disabled={loading}>Generate</button>
      </div>

      {loading && <PageLoader />}

      {fetched && data && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <p className="font-display font-bold text-white">Balance Sheet — {data.as_of}</p>
            <span className={`badge ${data.balanced ? 'text-success bg-success/10' : 'text-danger bg-danger/10'}`}>
              {data.balanced ? 'Balanced ✓' : 'Unbalanced ✗'}
            </span>
          </div>
          <AccountGroup title="Assets" data={data.assets} />
          <AccountGroup title="Liabilities" data={data.liabilities} />
          <AccountGroup title="Equity" data={data.equity} />
          <div className="border-t-2 border-border mt-4 pt-4 flex justify-between">
            <span className="font-semibold text-white">Total Liabilities + Equity</span>
            <span className="font-mono font-bold text-accent">{formatCurrency(data.liabilities_and_equity)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
