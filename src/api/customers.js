import api from './axiosInstance.js'

// GET /api/v1/admin/customers/
// params: { search, is_verified, page, page_size }
export const getCustomers = (params = {}) =>
  api.get('/admin/customers/', { params })

// GET /api/v1/admin/customers/:id/
export const getCustomerDetail = (id) =>
  api.get(`/admin/customers/${id}/`)

// GET /api/v1/admin/customers/:id/orders/
export const getCustomerOrders = (id, params = {}) =>
  api.get(`/admin/customers/${id}/orders/`, { params })

// PATCH /api/v1/admin/customers/:id/
export const updateCustomer = (id, payload) =>
  api.patch(`/admin/customers/${id}/`, payload)
