import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { getStaffDetail, updateStaff, resetStaffPassword } from '../../api/staff.js'
import { useFetch } from '../../hooks/useFetch.js'
import { PageLoader } from '../../components/common/Spinner.jsx'
import Badge from '../../components/common/Badge.jsx'
import { STAFF_ROLES } from '../../utils/constants.js'
import { formatDate } from '../../utils/formatters.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function StaffDetailPage() {
  const { id } = useParams()
  const { admin } = useAuth()
  const { data: member, loading, refetch } = useFetch(() => getStaffDetail(id), [id])
  const [saving, setSaving] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [resetting, setResetting] = useState(false)
  const [form, setForm] = useState(null)

  if (member && !form) {
    setForm({ full_name: member.full_name, role: member.role, is_active: member.is_active })
  }

  const save = async () => {
    setSaving(true)
    try { await updateStaff(id, form); refetch() }
    finally { setSaving(false) }
  }

  const resetPw = async () => {
    if (!newPassword) return
    setResetting(true)
    try { await resetStaffPassword(id, newPassword); setNewPassword('') }
    finally { setResetting(false) }
  }

  if (loading) return <PageLoader />
  if (!member) return <p className="text-muted">Staff member not found.</p>

  const role = STAFF_ROLES[member.role]

  return (
    <div className="max-w-lg space-y-6">
      <div className="page-header">
        <h1 className="page-title">{member.full_name}</h1>
        <Badge label={role?.label} colorClass={role?.color} />
      </div>

      {form && (
        <div className="card space-y-4">
          <p className="text-xs text-muted uppercase tracking-wide font-medium">Profile</p>
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} />
          </div>
          {admin?.role === 'superadmin' && (
            <div>
              <label className="label">Role</label>
              <select className="input" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
                {Object.entries(STAFF_ROLES).filter(([k]) => k !== 'superadmin').map(([k, { label }]) => (
                  <option key={k} value={k}>{label}</option>
                ))}
              </select>
            </div>
          )}
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))} />
            <label className="text-sm text-white">Active</label>
          </div>
          <div className="text-xs text-muted space-y-0.5">
            <p>Email: {member.email}</p>
            <p>Joined: {formatDate(member.date_joined)}</p>
          </div>
          <button className="btn-primary w-full" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
        </div>
      )}

      <div className="card space-y-4">
        <p className="text-xs text-muted uppercase tracking-wide font-medium">Reset Password</p>
        <input type="password" className="input" placeholder="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <button className="btn-ghost w-full" onClick={resetPw} disabled={resetting || !newPassword}>
          {resetting ? 'Resetting…' : 'Reset Password'}
        </button>
      </div>
    </div>
  )
}
