import { useState, useEffect } from 'react'
import { getStaff, createStaff, deactivateStaff } from '../../api/staff.js'
import Modal from '../../components/common/Modal.jsx'
import SearchInput from '../../components/common/SearchInput.jsx'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Badge from '../../components/common/Badge.jsx'
import { formatDate } from '../../utils/formatters.js'
import { STAFF_ROLES } from '../../utils/constants.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { Link } from 'react-router-dom'

const EMPTY = { email: '', full_name: '', role: 'staff', password: '' }

export default function StaffPage() {
  const { admin } = useAuth()
  const [staff, setStaff] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const fetch = () => {
    setLoading(true)
    getStaff({ search, page_size: 50 }).then(({ data }) => setStaff(data.results)).finally(() => setLoading(false))
  }

  useEffect(() => { fetch() }, [search])

  const save = async () => {
    setSaving(true)
    try { await createStaff(form); setModal(false); setForm(EMPTY); fetch() }
    finally { setSaving(false) }
  }

  const deactivate = async (id) => {
    if (!confirm('Deactivate this staff member?')) return
    await deactivateStaff(id); fetch()
  }

  return (
    <div className="space-y-4">
      <div className="page-header">
        <h1 className="page-title">Staff Management</h1>
        {admin?.role === 'superadmin' && (
          <button className="btn-primary" onClick={() => setModal(true)}>+ Add Staff</button>
        )}
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Search staff…" className="w-64" />

      {loading ? <PageLoader /> : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th></th></tr></thead>
            <tbody>
              {staff.map((s) => {
                const role = STAFF_ROLES[s.role]
                return (
                  <tr key={s.id}>
                    <td><Link to={`/staff/${s.id}`} className="text-white hover:text-accent transition-colors">{s.full_name}</Link></td>
                    <td className="text-muted text-sm">{s.email}</td>
                    <td><Badge label={role?.label} colorClass={role?.color} /></td>
                    <td><span className={`badge ${s.is_active ? 'text-success bg-success/10' : 'text-muted bg-surface-3'}`}>{s.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td className="text-muted text-xs">{formatDate(s.date_joined)}</td>
                    <td className="flex gap-2">
                      <Link to={`/staff/${s.id}`} className="text-xs text-accent hover:underline">Edit</Link>
                      {admin?.role === 'superadmin' && s.id !== admin.id && s.is_active && (
                        <button className="text-xs text-danger hover:underline" onClick={() => deactivate(s.id)}>Deactivate</button>
                      )}
                    </td>
                  </tr>
                )
              })}
              {!staff.length && <tr><td colSpan={6} className="text-center text-muted py-8">No staff found</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Add Staff Member">
        <div className="space-y-4">
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div>
            <label className="label">Role</label>
            <select className="input" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
              {Object.entries(STAFF_ROLES).filter(([k]) => k !== 'superadmin').map(([k, { label }]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Temporary Password</label>
            <input type="password" className="input" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          </div>
          <div className="flex gap-3 justify-end">
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={save} disabled={saving}>{saving ? 'Creating…' : 'Create'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
