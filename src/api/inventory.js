import api from './axiosInstance.js'

// ─── Categories ──────────────────────────────────────────────────────────────

// GET /api/v1/inventory/categories/
export const getCategories = () =>
  api.get('/inventory/categories/')

// GET /api/v1/inventory/categories/:slug/
export const getCategoryBySlug = (slug) =>
  api.get(`/inventory/categories/${slug}/`)

// POST /api/v1/inventory/categories/
export const createCategory = (payload) =>
  api.post('/inventory/admin/categories/', payload)

// PATCH /api/v1/inventory/categories/:id/
export const updateCategory = (id, payload) =>
  api.patch(`/inventory/admin/categories/${id}/`, payload)

// DELETE /api/v1/inventory/categories/:id/
export const deleteCategory = (id) =>
  api.delete(`/inventory/admin/categories/${id}/`)
// ─── Products ────────────────────────────────────────────────────────────────

// GET /api/v1/inventory/products/
// params: { category, is_active, search, page, page_size, ordering }
export const getProducts = (params = {}) =>
  api.get('/inventory/products/', { params })

// GET /api/v1/inventory/products/:slug/
export const getProductBySlug = (slug) =>
  api.get(`/inventory/products/${slug}/`)

// POST /api/v1/inventory/products/
export const createProduct = (payload) =>
  api.post('/inventory/products/', payload)

// PATCH /api/v1/inventory/products/:id/
export const updateProduct = (id, payload) =>
  api.patch(`/inventory/products/${id}/`, payload)

// DELETE /api/v1/inventory/products/:id/
export const deleteProduct = (id) =>
  api.delete(`/inventory/products/${id}/`)

// ─── Variants ────────────────────────────────────────────────────────────────

// GET /api/v1/inventory/products/:productId/variants/
export const getProductVariants = (productId) =>
  api.get(`/inventory/products/${productId}/variants/`)

// POST /api/v1/inventory/products/:productId/variants/
export const createVariant = (productId, payload) =>
  api.post(`/inventory/products/${productId}/variants/`, payload)

// PATCH /api/v1/inventory/products/:productId/variants/:variantId/
export const updateVariant = (productId, variantId, payload) =>
  api.patch(`/inventory/products/${productId}/variants/${variantId}/`, payload)

// DELETE /api/v1/inventory/products/:productId/variants/:variantId/
export const deleteVariant = (productId, variantId) =>
  api.delete(`/inventory/products/${productId}/variants/${variantId}/`)

// ─── Stock ───────────────────────────────────────────────────────────────────

// GET /api/v1/inventory/stock/
// params: { low_stock, page }
export const getStock = (params = {}) =>
  api.get('/inventory/stock/', { params })

// PATCH /api/v1/inventory/stock/:variantId/adjust/
export const adjustStock = (variantId, delta, reason) =>
  api.patch(`/inventory/stock/${variantId}/adjust/`, { delta, reason })
