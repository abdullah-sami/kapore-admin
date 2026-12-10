import api from './axiosInstance.js'

// TODO(backend): NONE of these exist yet. /api/v1/admin/ has only auth, me, users
// and activity-logs; /api/v1/customers/ has only customer-facing auth, me and addresses.
// Every call below currently returns 404. Paths are the intended contract; adjust
// once the backend routes are added.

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
