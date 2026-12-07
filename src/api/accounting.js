import api from './axiosInstance.js'

// ─── Chart of Accounts ────────────────────────────────────────────────────────

// GET /api/v1/accounting/accounts/
export const getAccounts = () =>
  api.get('/accounting/accounts/')

// POST /api/v1/accounting/accounts/
export const createAccount = (payload) =>
  api.post('/accounting/accounts/', payload)

// PATCH /api/v1/accounting/accounts/:id/
export const updateAccount = (id, payload) =>
  api.patch(`/accounting/accounts/${id}/`, payload)

// ─── Journal Entries ─────────────────────────────────────────────────────────

// GET /api/v1/accounting/journal-entries/
// params: { is_posted, date_from, date_to, page, page_size }
export const getJournalEntries = (params = {}) =>
  api.get('/accounting/journal-entries/', { params })

// GET /api/v1/accounting/journal-entries/:id/
export const getJournalEntryDetail = (id) =>
  api.get(`/accounting/journal-entries/${id}/`)

// POST /api/v1/accounting/journal-entries/
export const createJournalEntry = (payload) =>
  api.post('/accounting/journal-entries/', payload)

// PATCH /api/v1/accounting/journal-entries/:id/post/
export const postJournalEntry = (id) =>
  api.patch(`/accounting/journal-entries/${id}/post/`)

// ─── Reports ─────────────────────────────────────────────────────────────────

// GET /api/v1/accounting/reports/balance-sheet/?date=YYYY-MM-DD
export const getBalanceSheet = (date) =>
  api.get('/accounting/reports/balance-sheet/', { params: { date } })

// GET /api/v1/accounting/reports/profit-loss/?from=YYYY-MM-DD&to=YYYY-MM-DD
export const getProfitLoss = (from, to) =>
  api.get('/accounting/reports/profit-loss/', { params: { from, to } })

// GET /api/v1/accounting/reports/trial-balance/?date=YYYY-MM-DD
export const getTrialBalance = (date) =>
  api.get('/accounting/reports/trial-balance/', { params: { date } })
