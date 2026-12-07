import { useState } from 'react'
import { getAccounts, createAccount, updateAccount } from '../../api/accounting.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Modal from '../../components/common/Modal.jsx'
import { ACCOUNT_TYPES } from '../../utils/constants.js'

const EMPTY = { code: '', name: '', account_type: 'asset', parent: null, description: '', is_active: true }

export default function ChartOfAccountsPage() {
  const { data: accounts, loading, refetch } = useFetch(getAccounts)
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const openNew = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (a) => { setEditing(a); setForm({ code: a.code, name: a.name, account_type: a.account_type, parent: a.parent, description: a.description, is_active: a.is_active }); setModal(true) }

  const save = async () => {
    setSaving(true)
    try {
      editing ? await updateAccount(editing.id, form) : await createAccount(form)
      refetch(); setModal(false)
    } finally { setSaving(false) }
  }

  const grouped = ACCOUNT_TYPES.reduce((acc, t) => {
    acc[t] = (accounts || []).filter((a) => a.account_type === t)
    return acc
  }, {})

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Chart of Accounts</h1>
        <button className="btn-primary" onClick={openNew}>+ Add Account</button>
      </div>

      {ACCOUNT_TYPES.map((type) => (
        <div key={type} className="card">
          <p className="text-xs text-muted uppercase tracking-widest font-semibold mb-3 capitalize">{type}</p>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Code</th><th>Name</th><th>Description</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {grouped[type].map((a) => (
                  <tr key={a.id}>
                    <td className="font-mono text-xs text-accent">{a.code}</td>
                    <td className="font-medium">{a.name}</td>
                    <td className="text-muted text-xs">{a.description || '—'}</td>
                    <td><span className={`badge ${a.is_active ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>{a.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td><button className="text-xs text-accent hover:underline" onClick={() => openEdit(a)}>Edit</button></td>
                  </tr>
                ))}
                {!grouped[type].length && <tr><td colSpan={5} className="text-muted text-xs py-4">None</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Account' : 'New Account'}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Code</label>
              <input className="input font-mono" value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.account_type} onChange={(e) => setForm((f) => ({ ...f, account_type: e.target.value }))}>
                {ACCOUNT_TYPES.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label className="label">Description</label>
            <input className="input" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))} />
            <label className="text-sm text-white">Active</label>
          </div>
          <div className="flex gap-3 justify-end">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
