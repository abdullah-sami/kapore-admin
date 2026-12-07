import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getJournalEntries, createJournalEntry, postJournalEntry } from '../../api/accounting.js'
import { getAccounts } from '../../api/accounting.js'
import Pagination from '../../components/common/Pagination.jsx'
import Modal from '../../components/common/Modal.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import { formatDate, formatCurrency } from '../../utils/formatters.js'
import Badge from '../../components/common/Badge.jsx'

const EMPTY_LINE = { account: '', debit: '0.00', credit: '0.00', note: '' }

export default function JournalEntriesPage() {
  const [entries, setEntries] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [accounts, setAccounts] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ description: '', entry_date: new Date().toISOString().slice(0, 10), lines: [EMPTY_LINE, EMPTY_LINE] })
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState('')

  const fetchEntries = (p) => {
    setLoading(true)
    const params = { page: p, page_size: 20 }
    if (filter !== '') params.is_posted = filter
    getJournalEntries(params).then(({ data }) => { setEntries(data.results); setCount(data.count) }).finally(() => setLoading(false))
  }

  useEffect(() => { getAccounts().then(({ data }) => setAccounts(data)) }, [])
  useEffect(() => { fetchEntries(1); setPage(1) }, [filter])
  useEffect(() => { fetchEntries(page) }, [page])

  const addLine = () => setForm((f) => ({ ...f, lines: [...f.lines, { ...EMPTY_LINE }] }))
  const updateLine = (i, field, val) => setForm((f) => { const lines = [...f.lines]; lines[i] = { ...lines[i], [field]: val }; return { ...f, lines } })
  const removeLine = (i) => setForm((f) => ({ ...f, lines: f.lines.filter((_, idx) => idx !== i) }))

  const totalDebit = form.lines.reduce((s, l) => s + parseFloat(l.debit || 0), 0)
  const totalCredit = form.lines.reduce((s, l) => s + parseFloat(l.credit || 0), 0)
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01

  const save = async () => {
    setSaving(true)
    try { await createJournalEntry(form); setModal(false); fetchEntries(1) }
    finally { setSaving(false) }
  }

  const post = async (id) => {
    await postJournalEntry(id)
    fetchEntries(page)
  }

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">Journal Entries</h1>
        <button className="btn-primary" onClick={() => setModal(true)}>+ New Entry</button>
      </div>

      <div className="flex gap-2">
        {[['', 'All'], ['false', 'Draft'], ['true', 'Posted']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === v ? 'bg-accent text-surface' : 'bg-surface-2 text-muted border border-border hover:text-white'}`}>{l}</button>
        ))}
      </div>

      {loading ? <PageLoader /> : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr><th>Ref</th><th>Description</th><th>Date</th><th>By</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {entries.map((e) => (
                  <tr key={e.id}>
                    <td className="font-mono text-xs text-accent">{e.reference_number}</td>
                    <td className="text-white/80">{e.description}</td>
                    <td className="text-muted text-xs">{formatDate(e.entry_date)}</td>
                    <td className="text-muted text-xs">{e.created_by}</td>
                    <td><Badge label={e.is_posted ? 'Posted' : 'Draft'} colorClass={e.is_posted ? 'text-success bg-success/10' : 'text-warning bg-warning/10'} /></td>
                    <td className="flex gap-2">
                      <Link to={`/accounting/journal/${e.id}`} className="text-xs text-accent hover:underline">View</Link>
                      {!e.is_posted && (
                        <button className="text-xs text-success hover:underline" onClick={() => post(e.id)}>Post</button>
                      )}
                    </td>
                  </tr>
                ))}
                {!entries.length && <tr><td colSpan={6} className="text-center text-muted py-8">No entries</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination page={page} count={count} pageSize={20} onPageChange={setPage} />
        </>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="New Journal Entry" size="xl">
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Description</label>
              <input className="input" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div>
              <label className="label">Date</label>
              <input type="date" className="input" value={form.entry_date} onChange={(e) => setForm((f) => ({ ...f, entry_date: e.target.value }))} />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="label mb-0">Lines</label>
              <button className="text-xs text-accent hover:underline" onClick={addLine}>+ Add line</button>
            </div>
            <div className="space-y-2">
              {form.lines.map((line, i) => (
                <div key={i} className="grid grid-cols-12 gap-2 items-center">
                  <select className="input col-span-4" value={line.account} onChange={(e) => updateLine(i, 'account', e.target.value)}>
                    <option value="">Account…</option>
                    {accounts.map((a) => <option key={a.id} value={a.id}>{a.code} — {a.name}</option>)}
                  </select>
                  <input className="input col-span-2" type="number" placeholder="Debit" value={line.debit} onChange={(e) => updateLine(i, 'debit', e.target.value)} />
                  <input className="input col-span-2" type="number" placeholder="Credit" value={line.credit} onChange={(e) => updateLine(i, 'credit', e.target.value)} />
                  <input className="input col-span-3" placeholder="Note" value={line.note} onChange={(e) => updateLine(i, 'note', e.target.value)} />
                  <button className="text-danger col-span-1 text-center text-xl" onClick={() => removeLine(i)}>×</button>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-8 mt-3 text-sm">
              <span className="text-muted">Debit: <span className="font-mono text-white">{formatCurrency(totalDebit)}</span></span>
              <span className="text-muted">Credit: <span className="font-mono text-white">{formatCurrency(totalCredit)}</span></span>
              <span className={isBalanced ? 'text-success' : 'text-danger'}>{isBalanced ? '✓ Balanced' : '✗ Unbalanced'}</span>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving || !isBalanced}>{saving ? 'Saving…' : 'Save Draft'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
