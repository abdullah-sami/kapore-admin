import { useState } from 'react'
import { getTrialBalance } from '../../api/accounting.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency } from '../../utils/formatters.js'

export default function TrialBalancePage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try { const r = await getTrialBalance(date); setData(r.data) }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="page-header"><h1 className="page-title">Trial Balance</h1></div>

      <div className="flex gap-3 items-end">
        <div><label className="label">As of Date</label><input type="date" className="input w-48" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <button className="btn-primary" onClick={fetch} disabled={loading}>Generate</button>
      </div>

      {loading && <PageLoader />}

      {data && (
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <p className="font-display font-bold text-white">Trial Balance — {data.as_of}</p>
            <span className={`badge ${data.balanced ? 'text-success bg-success/10' : 'text-danger bg-danger/10'}`}>
              {data.balanced ? 'Balanced ✓' : 'Unbalanced ✗'}
            </span>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Code</th><th>Account</th><th>Type</th><th className="text-right">Debit</th><th className="text-right">Credit</th></tr></thead>
              <tbody>
                {data.accounts.map((a) => (
                  <tr key={a.code}>
                    <td className="font-mono text-xs text-muted">{a.code}</td>
                    <td>{a.name}</td>
                    <td className="text-xs text-muted capitalize">{a.account_type}</td>
                    <td className="text-right font-mono">{parseFloat(a.debit) > 0 ? formatCurrency(a.debit) : '—'}</td>
                    <td className="text-right font-mono">{parseFloat(a.credit) > 0 ? formatCurrency(a.credit) : '—'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border">
                  <td colSpan={3} className="px-4 py-2 font-bold text-white">Total</td>
                  <td className="px-4 py-2 text-right font-mono font-bold text-accent">{formatCurrency(data.total_debit)}</td>
                  <td className="px-4 py-2 text-right font-mono font-bold text-accent">{formatCurrency(data.total_credit)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
