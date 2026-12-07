import api from './axiosInstance.js'

// GET /api/v1/admin/staff/
// params: { role, is_active, page, page_size, search }
export const getStaff = (params = {}) =>
  api.get('/admin/staff/', { params })

// GET /api/v1/admin/staff/:id/
export const getStaffDetail = (id) =>
  api.get(`/admin/staff/${id}/`)

// POST /api/v1/admin/staff/
// body: { email, full_name, role, password }
export const createStaff = (payload) =>
  api.post('/admin/staff/', payload)

// PATCH /api/v1/admin/staff/:id/
export const updateStaff = (id, payload) =>
  api.patch(`/admin/staff/${id}/`, payload)

// DELETE /api/v1/admin/staff/:id/  (deactivate)
export const deactivateStaff = (id) =>
  api.delete(`/admin/staff/${id}/`)

// PATCH /api/v1/admin/staff/:id/reset-password/
export const resetStaffPassword = (id, newPassword) =>
  api.patch(`/admin/staff/${id}/reset-password/`, { password: newPassword })
