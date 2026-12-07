import api from './axiosInstance.js'

// ─── Expenses ────────────────────────────────────────────────────────────────

// GET /api/v1/finance/expenses/
// params: { category, date_from, date_to, page, page_size }
export const getExpenses = (params = {}) =>
  api.get('/finance/expenses/', { params })

// GET /api/v1/finance/expenses/:id/
export const getExpenseDetail = (id) =>
  api.get(`/finance/expenses/${id}/`)

// POST /api/v1/finance/expenses/
export const createExpense = (payload) =>
  api.post('/finance/expenses/', payload)

// PATCH /api/v1/finance/expenses/:id/
export const updateExpense = (id, payload) =>
  api.patch(`/finance/expenses/${id}/`, payload)

// DELETE /api/v1/finance/expenses/:id/
export const deleteExpense = (id) =>
  api.delete(`/finance/expenses/${id}/`)

// ─── Payments ────────────────────────────────────────────────────────────────

// GET /api/v1/finance/payments/
// params: { method, status, date_from, date_to, page }
export const getPayments = (params = {}) =>
  api.get('/finance/payments/', { params })

// GET /api/v1/finance/payments/:id/
export const getPaymentDetail = (id) =>
  api.get(`/finance/payments/${id}/`)

// ─── Dashboard Finance Summary ────────────────────────────────────────────────

// GET /api/v1/finance/summary/
// params: { period: 'today' | 'week' | 'month' | 'year' }
export const getFinanceSummary = (period = 'month') =>
  api.get('/finance/summary/', { params: { period } })
