import api from './axiosInstance.js'
import { createRefund } from './finance.js'

// Admin order endpoints live under /sales/admin/orders/.
// (/sales/orders/ is the CUSTOMER endpoint and rejects admin tokens.)

// GET /api/v1/sales/admin/orders/
// params: { status, payment_status, date_from, date_to, search, page, page_size }
export const getOrders = (params = {}) =>
  api.get('/sales/admin/orders/', { params })

// GET /api/v1/sales/admin/orders/:id/   (id = order UUID)
export const getOrderDetail = (id) =>
  api.get(`/sales/admin/orders/${id}/`)

// PATCH /api/v1/sales/admin/orders/:id/status/
// body: { status, note? }
export const updateOrderStatus = (id, status, note = '') =>
  api.patch(`/sales/admin/orders/${id}/status/`, { status, ...(note && { note }) })

// ─── Payments & refunds (implemented in finance.js, re-exported for callers) ─
// verifyPayment / rejectPayment now take the PAYMENT id (order.payment.id),
// not the order id. rejectPayment requires a note.
export { verifyPayment, rejectPayment } from './finance.js'

// POST /api/v1/finance/admin/refunds/
// payload: { payment, amount, method, recipient_number, reason }  (order is added here)
export const refundOrder = (orderId, payload) =>
  createRefund({ order: orderId, ...payload })

// ─── Not available on the backend yet ────────────────────────────────────────

// TODO(backend): no admin manual-order endpoint (checkout is cart-based). -> 404/405
// POST /api/v1/sales/admin/orders/
export const createOrder = (payload) =>
  api.post('/sales/admin/orders/', payload)

// TODO(backend): no endpoint. Admin order detail does not embed payment either;
// OrderSerializer has no `payment` field (OrderDetail.jsx reads order.payment).
// GET /api/v1/sales/admin/orders/:id/payment/
export const getOrderPayment = (orderId) =>
  api.get(`/sales/admin/orders/${orderId}/payment/`)

// TODO(backend): no endpoint.
// GET /api/v1/sales/admin/orders/stats/
export const getOrderStats = () =>
  api.get('/sales/admin/orders/stats/')

// ─── Coupons (backend exists, admin UI not built yet) ────────────────────────

// GET /api/v1/sales/admin/coupons/
export const getCoupons = () =>
  api.get('/sales/admin/coupons/')

// POST /api/v1/sales/admin/coupons/
export const createCoupon = (payload) =>
  api.post('/sales/admin/coupons/', payload)

// PATCH /api/v1/sales/admin/coupons/:id/
export const updateCoupon = (id, payload) =>
  api.patch(`/sales/admin/coupons/${id}/`, payload)
