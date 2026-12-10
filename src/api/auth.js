import api from './axiosInstance.js'

// POST /api/v1/admin/auth/login/
export const loginAdmin = (email, password) =>
  api.post('/admin/auth/login/', { email, password })

// POST /api/v1/admin/auth/logout/
export const logoutAdmin = () =>
  api.post('/admin/auth/logout/')

// POST /api/v1/admin/auth/refresh/
export const refreshAdminToken = (refresh) =>
  api.post('/admin/auth/refresh/', { refresh })

// GET /api/v1/admin/me/   (was /admin/auth/me/ -> 404)
export const getAdminMe = () =>
  api.get('/admin/me/')

// PATCH /api/v1/admin/me/
// body: { full_name }  (staff cannot change their own role)
export const updateAdminMe = (payload) =>
  api.patch('/admin/me/', payload)
