import { useState } from 'react'
import { getProfitLoss } from '../../api/accounting.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency } from '../../utils/formatters.js'

function AccountGroup({ title, data, valueColor }) {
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
              <td className={`text-right font-mono ${valueColor}`}>{formatCurrency(a.balance)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-border">
            <td colSpan={2} className="px-4 py-2 text-xs font-semibold text-white">Total {title}</td>
            <td className={`px-4 py-2 text-right font-mono font-bold ${valueColor}`}>{formatCurrency(data.total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default function ProfitLossPage() {
  const today = new Date().toISOString().slice(0, 10)
  const firstOfMonth = today.slice(0, 8) + '01'
  const [from, setFrom] = useState(firstOfMonth)
  const [to, setTo] = useState(today)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try { const r = await getProfitLoss(from, to); setData(r.data) }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="page-header"><h1 className="page-title">Profit & Loss</h1></div>

      <div className="flex gap-3 items-end flex-wrap">
        <div><label className="label">From</label><input type="date" className="input w-44" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div><label className="label">To</label><input type="date" className="input w-44" value={to} onChange={(e) => setTo(e.target.value)} /></div>
        <button className="btn-primary" onClick={fetch} disabled={loading}>Generate</button>
      </div>

      {loading && <PageLoader />}

      {data && (
        <div className="card">
          <p className="font-display font-bold text-white mb-6">P&L — {data.from} to {data.to}</p>
          <AccountGroup title="Revenue" data={data.revenue} valueColor="text-success" />
          <AccountGroup title="Expenses" data={data.expenses} valueColor="text-danger" />
          <div className="border-t-2 border-border mt-4 pt-4 flex justify-between">
            <span className="font-semibold text-white">Net Profit</span>
            <span className={`font-mono font-bold text-lg ${data.profitable ? 'text-success' : 'text-danger'}`}>
              {formatCurrency(data.net_profit)}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
