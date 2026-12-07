import api from './axiosInstance.js'

// GET /api/v1/sales/orders/  (admin)
// params: { status, payment_status, page, page_size, search, date_from, date_to }
export const getOrders = (params = {}) =>
  api.get('/sales/orders/', { params })

// GET /api/v1/sales/orders/:id/
export const getOrderDetail = (id) =>
  api.get(`/sales/orders/${id}/`)

// PATCH /api/v1/sales/orders/:id/
// body: { status }
export const updateOrderStatus = (id, status) =>
  api.patch(`/sales/orders/${id}/`, { status })

// POST /api/v1/sales/orders/  (admin manual order creation)
export const createOrder = (payload) =>
  api.post('/sales/orders/', payload)

// GET /api/v1/sales/orders/:id/payment/
export const getOrderPayment = (orderId) =>
  api.get(`/sales/orders/${orderId}/payment/`)

// PATCH /api/v1/sales/orders/:id/payment/verify/
export const verifyPayment = (orderId) =>
  api.patch(`/sales/orders/${orderId}/payment/verify/`)

// PATCH /api/v1/sales/orders/:id/payment/reject/
export const rejectPayment = (orderId, reason) =>
  api.patch(`/sales/orders/${orderId}/payment/reject/`, { reason })

// POST /api/v1/sales/orders/:id/refund/
export const refundOrder = (orderId, payload) =>
  api.post(`/sales/orders/${orderId}/refund/`, payload)

// GET /api/v1/sales/orders/stats/
// Returns aggregate counts by status for dashboard
export const getOrderStats = () =>
  api.get('/sales/orders/stats/')
