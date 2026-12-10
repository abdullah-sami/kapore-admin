import api from './axiosInstance.js'

// Backend: /api/v1/admin/users/  (superadmin only; list is an unpaginated array,
// no search/filter params, no GET-by-id, no DELETE, no password reset).
// This file normalises that so existing pages (which read data.results) keep working.

const matches = (u, { role, is_active, search }) => {
  if (role && u.role !== role) return false
  if (is_active !== undefined && is_active !== '' && String(u.is_active) !== String(is_active)) return false
  if (search) {
    const q = search.toLowerCase()
    if (!`${u.full_name} ${u.email}`.toLowerCase().includes(q)) return false
  }
  return true
}

// GET /api/v1/admin/users/  -> returned as { count, results } with client-side filtering
// params: { role, is_active, search }
export const getStaff = async (params = {}) => {
  const res = await api.get('/admin/users/')
  const list = Array.isArray(res.data) ? res.data : res.data.results ?? []
  const results = list.filter((u) => matches(u, params))
  return { ...res, data: { count: results.length, next: null, previous: null, results } }
}

// No GET /admin/users/:id/ on the backend: look the user up in the list.
export const getStaffDetail = async (id) => {
  const res = await api.get('/admin/users/')
  const list = Array.isArray(res.data) ? res.data : res.data.results ?? []
  const user = list.find((u) => u.id === id)
  if (!user) {
    const err = new Error('Staff member not found.')
    err.response = { status: 404, data: { detail: 'Staff member not found.' } }
    throw err
  }
  return { ...res, data: user }
}

// POST /api/v1/admin/users/
// body: { email, full_name, role: 'superadmin'|'manager'|'staff', password }
export const createStaff = (payload) =>
  api.post('/admin/users/', payload)

// PATCH /api/v1/admin/users/:id/
// body: { full_name?, role?, is_active? }
export const updateStaff = (id, payload) =>
  api.patch(`/admin/users/${id}/`, payload)

// No DELETE on the backend: deactivate via is_active=false.
export const deactivateStaff = (id) =>
  api.patch(`/admin/users/${id}/`, { is_active: false })

// TODO(backend): no password reset endpoint (AdminUserUpdateSerializer only accepts
// full_name, role, is_active). This will 400/ignore until one is added, e.g.
// PATCH /api/v1/admin/users/:id/reset-password/
export const resetStaffPassword = (id, newPassword) =>
  api.patch(`/admin/users/${id}/reset-password/`, { password: newPassword })

// ─── Activity logs ───────────────────────────────────────────────────────────

// GET /api/v1/admin/activity-logs/   (paginated)
export const getActivityLogs = (params = {}) =>
  api.get('/admin/activity-logs/', { params })
