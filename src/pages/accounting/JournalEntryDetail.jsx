import { useParams } from 'react-router-dom'
import { getJournalEntryDetail, postJournalEntry } from '../../api/accounting.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Badge from '../../components/common/Badge.jsx'
import { formatDate, formatCurrency } from '../../utils/formatters.js'
import { useState } from 'react'

export default function JournalEntryDetailPage() {
  const { id } = useParams()
  const { data: entry, loading, refetch } = useFetch(() => getJournalEntryDetail(id), [id])
  const [posting, setPosting] = useState(false)

  const handlePost = async () => {
    setPosting(true)
    try { await postJournalEntry(id); refetch() }
    finally { setPosting(false) }
  }

  if (loading) return <PageLoader />
  if (!entry) return <p className="text-muted">Entry not found.</p>

  const totalDebit = entry.lines?.reduce((s, l) => s + parseFloat(l.debit), 0) || 0

  return (
    <div className="max-w-3xl space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title font-mono">{entry.reference_number}</h1>
          <p className="text-muted text-sm mt-0.5">{entry.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge label={entry.is_posted ? 'Posted' : 'Draft'} colorClass={entry.is_posted ? 'text-success bg-success/10' : 'text-warning bg-warning/10'} />
          {!entry.is_posted && (
            <button className="btn-primary" onClick={handlePost} disabled={posting}>
              {posting ? 'Posting…' : 'Post Entry'}
            </button>
          )}
        </div>
      </div>

      <div className="card">
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div><dt className="text-muted">Date</dt><dd className="text-white mt-0.5">{formatDate(entry.entry_date)}</dd></div>
          <div><dt className="text-muted">Created By</dt><dd className="text-white mt-0.5">{entry.created_by}</dd></div>
          <div><dt className="text-muted">Balanced</dt><dd className={`mt-0.5 ${entry.is_balanced ? 'text-success' : 'text-danger'}`}>{entry.is_balanced ? 'Yes' : 'No'}</dd></div>
          <div><dt className="text-muted">Total</dt><dd className="text-white font-mono mt-0.5">{formatCurrency(totalDebit)}</dd></div>
        </dl>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-white mb-4">Lines</p>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr><th>Account</th><th>Debit</th><th>Credit</th><th>Note</th></tr>
            </thead>
            <tbody>
              {entry.lines?.map((line) => (
                <tr key={line.id}>
                  <td>
                    <span className="font-mono text-xs text-muted">{line.account_code}</span>
                    <span className="ml-2 text-white text-sm">{line.account_name}</span>
                  </td>
                  <td className="font-mono">{parseFloat(line.debit) > 0 ? formatCurrency(line.debit) : '—'}</td>
                  <td className="font-mono">{parseFloat(line.credit) > 0 ? formatCurrency(line.credit) : '—'}</td>
                  <td className="text-muted text-xs">{line.note}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border">
                <td className="px-4 py-2 text-muted text-xs font-medium">Total</td>
                <td className="px-4 py-2 font-mono font-semibold">{formatCurrency(totalDebit)}</td>
                <td className="px-4 py-2 font-mono font-semibold">{formatCurrency(totalDebit)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
