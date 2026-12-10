import api from './axiosInstance.js'

// All finance admin endpoints live under /finance/admin/...

// ─── Expense categories ──────────────────────────────────────────────────────

// GET /api/v1/finance/admin/expense-categories/
export const getExpenseCategories = () =>
  api.get('/finance/admin/expense-categories/')

// POST /api/v1/finance/admin/expense-categories/
// body: { name, description }
export const createExpenseCategory = (payload) =>
  api.post('/finance/admin/expense-categories/', payload)

// ─── Expenses ────────────────────────────────────────────────────────────────

// GET /api/v1/finance/admin/expenses/
// params: { category (uuid), date_from, date_to, page, page_size }
export const getExpenses = (params = {}) =>
  api.get('/finance/admin/expenses/', { params })

// POST /api/v1/finance/admin/expenses/
// body: { category, title, description, amount, receipt_url, incurred_on }
export const createExpense = (payload) =>
  api.post('/finance/admin/expenses/', payload)

// PATCH /api/v1/finance/admin/expenses/:id/
export const updateExpense = (id, payload) =>
  api.patch(`/finance/admin/expenses/${id}/`, payload)

// TODO(backend): AdminExpenseDetailView only implements PATCH. GET and DELETE return 405.
// GET /api/v1/finance/admin/expenses/:id/
export const getExpenseDetail = (id) =>
  api.get(`/finance/admin/expenses/${id}/`)

// DELETE /api/v1/finance/admin/expenses/:id/
export const deleteExpense = (id) =>
  api.delete(`/finance/admin/expenses/${id}/`)

// ─── Payments ────────────────────────────────────────────────────────────────

// GET /api/v1/finance/admin/payments/
// params: { status, method, date (YYYY-MM-DD), page, page_size }
export const getPayments = (params = {}) =>
  api.get('/finance/admin/payments/', { params })

// GET /api/v1/finance/admin/payments/:id/
export const getPaymentDetail = (id) =>
  api.get(`/finance/admin/payments/${id}/`)

// PATCH /api/v1/finance/admin/payments/:paymentId/verify/
// NOTE: takes the PAYMENT id, not the order id.
export const verifyPayment = (paymentId, adminNote = '') =>
  api.patch(`/finance/admin/payments/${paymentId}/verify/`, { admin_note: adminNote })

// PATCH /api/v1/finance/admin/payments/:paymentId/reject/
// admin_note is REQUIRED by the backend for rejections.
export const rejectPayment = (paymentId, adminNote) =>
  api.patch(`/finance/admin/payments/${paymentId}/reject/`, { admin_note: adminNote })

// ─── Refunds ─────────────────────────────────────────────────────────────────

// GET /api/v1/finance/admin/refunds/
export const getRefunds = (params = {}) =>
  api.get('/finance/admin/refunds/', { params })

// POST /api/v1/finance/admin/refunds/
// body: { payment, order, amount, method: 'bkash'|'nagad'|'cash', recipient_number, reason }
export const createRefund = (payload) =>
  api.post('/finance/admin/refunds/', payload)

// PATCH /api/v1/finance/admin/refunds/:id/
// body: { status: 'pending'|'approved'|'processed'|'rejected', proof_url? }
export const updateRefund = (id, payload) =>
  api.patch(`/finance/admin/refunds/${id}/`, payload)

// ─── Dashboard finance summary ───────────────────────────────────────────────

// TODO(backend): endpoint does not exist yet -> 404.
// GET /api/v1/finance/admin/summary/
// params: { period: 'today' | 'week' | 'month' | 'year' }
export const getFinanceSummary = (period = 'month') =>
  api.get('/finance/admin/summary/', { params: { period } })
