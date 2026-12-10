import api from './axiosInstance.js'

// TODO(backend): NONE of these exist yet (no /api/v1/admin/reports/ routes).
// Every call below currently returns 404. Paths are the intended contract.
// Financial statements (balance sheet, P&L, trial balance) already work and
// live in accounting.js under /accounting/reports/.

// GET /api/v1/admin/reports/sales/
// params: { from, to, group_by: 'day'|'week'|'month' }
export const getSalesReport = (params = {}) =>
  api.get('/admin/reports/sales/', { params })

// GET /api/v1/admin/reports/top-products/
// params: { from, to, limit }
export const getTopProducts = (params = {}) =>
  api.get('/admin/reports/top-products/', { params })

// GET /api/v1/admin/reports/top-customers/
// params: { from, to, limit }
export const getTopCustomers = (params = {}) =>
  api.get('/admin/reports/top-customers/', { params })

// GET /api/v1/admin/reports/payment-methods/
// params: { from, to }
export const getPaymentMethodReport = (params = {}) =>
  api.get('/admin/reports/payment-methods/', { params })

// GET /api/v1/admin/reports/dashboard/
// Returns all key KPIs for the dashboard in one call
export const getDashboardStats = () =>
  api.get('/admin/reports/dashboard/')
