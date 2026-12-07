import { useState, useEffect } from 'react'
import { getExpenses, createExpense, getFinanceSummary } from '../../api/finance.js'
import StatCard from '../../components/common/StatCard.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import Modal from '../../components/common/Modal.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatCurrency, formatDate } from '../../utils/formatters.js'

const EMPTY = { account: '', amount: '', description: '', expense_date: new Date().toISOString().slice(0, 10) }

export default function FinancePage() {
  const [summary, setSummary] = useState(null)
  const [expenses, setExpenses] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const fetchExpenses = (p) => {
    setLoading(true)
    getExpenses({ page: p, page_size: 20 })
      .then(({ data }) => { setExpenses(data.results); setCount(data.count) })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    getFinanceSummary('month').then(({ data }) => setSummary(data))
    fetchExpenses(1)
  }, [])

  useEffect(() => { fetchExpenses(page) }, [page])

  const save = async () => {
    setSaving(true)
    try { await createExpense(form); setModal(false); setForm(EMPTY); fetchExpenses(1) }
    finally { setSaving(false) }
  }

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Finance</h1>
        <button className="btn-primary" onClick={() => setModal(true)}>+ Log Expense</button>
      </div>

      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Revenue (Month)" value={formatCurrency(summary.revenue)} />
          <StatCard label="Expenses (Month)" value={formatCurrency(summary.expenses)} />
          <StatCard label="Net Profit" value={formatCurrency(summary.net_profit)} trendUp={summary.net_profit > 0} />
          <StatCard label="Pending Payments" value={summary.pending_payments ?? '—'} />
        </div>
      )}

      <div className="card">
        <p className="text-sm font-medium text-white mb-4">Recent Expenses</p>
        {loading ? <PageLoader /> : (
          <>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr><th>Date</th><th>Description</th><th>Account</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  {expenses.map((e) => (
                    <tr key={e.id}>
                      <td className="text-muted text-xs">{formatDate(e.expense_date)}</td>
                      <td className="text-white/80">{e.description}</td>
                      <td className="text-muted text-xs">{e.account_name}</td>
                      <td className="font-mono text-danger">{formatCurrency(e.amount)}</td>
                    </tr>
                  ))}
                  {!expenses.length && <tr><td colSpan={4} className="text-center text-muted py-6">No expenses recorded</td></tr>}
                </tbody>
              </table>
            </div>
            <Pagination page={page} count={count} pageSize={20} onPageChange={setPage} />
          </>
        )}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Log Expense">
        <div className="space-y-4">
          <div>
            <label className="label">Date</label>
            <input type="date" className="input" value={form.expense_date} onChange={(e) => setForm((f) => ({ ...f, expense_date: e.target.value }))} />
          </div>
          <div>
            <label className="label">Description</label>
            <input className="input" placeholder="e.g. Packaging materials" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>
          <div>
            <label className="label">Amount (৳)</label>
            <input type="number" className="input" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
          </div>
          <div className="flex gap-3 justify-end">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Log Expense'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
