import api from './axiosInstance.js'

// Writes and admin lists live under /inventory/admin/...
// The public /inventory/products/ and /categories/ views hide inactive items
// and omit cost_price, so admin lists use the admin routes.

// ─── Categories ──────────────────────────────────────────────────────────────

// GET /api/v1/inventory/admin/categories/   (includes inactive)
export const getCategories = () =>
  api.get('/inventory/admin/categories/')

// GET /api/v1/inventory/categories/:slug/   (public; active only)
export const getCategoryBySlug = (slug) =>
  api.get(`/inventory/categories/${slug}/`)

// POST /api/v1/inventory/admin/categories/
export const createCategory = (payload) =>
  api.post('/inventory/admin/categories/', payload)

// PATCH /api/v1/inventory/admin/categories/:id/
export const updateCategory = (id, payload) =>
  api.patch(`/inventory/admin/categories/${id}/`, payload)

// Backend has no DELETE for categories: soft-delete via is_active=false.
export const deleteCategory = (id) =>
  api.patch(`/inventory/admin/categories/${id}/`, { is_active: false })

// ─── Products ────────────────────────────────────────────────────────────────

// GET /api/v1/inventory/admin/products/   (includes inactive, variants, cost_price)
// params: { page, page_size }
// TODO(backend): admin list currently ignores search / category / is_active / ordering.
export const getProducts = (params = {}) =>
  api.get('/inventory/admin/products/', { params })

// GET /api/v1/inventory/products/:slug/
// Public view: 404s for inactive products and has no cost_price.
// TODO(backend): add an admin product detail GET (AdminProductDetailView is PATCH/DELETE only).
export const getProductBySlug = (slug) =>
  api.get(`/inventory/products/${slug}/`)

// POST /api/v1/inventory/admin/products/
export const createProduct = (payload) =>
  api.post('/inventory/admin/products/', payload)

// PATCH /api/v1/inventory/admin/products/:id/
export const updateProduct = (id, payload) =>
  api.patch(`/inventory/admin/products/${id}/`, payload)

// DELETE /api/v1/inventory/admin/products/:id/   (soft delete)
export const deleteProduct = (id) =>
  api.delete(`/inventory/admin/products/${id}/`)

// ─── Product images (Cloudinary URL is sent to backend) ──────────────────────

// POST /api/v1/inventory/admin/products/:productId/images/
// body: { image_url, is_primary, sort_order }
export const addProductImage = (productId, payload) =>
  api.post(`/inventory/admin/products/${productId}/images/`, payload)

// DELETE /api/v1/inventory/admin/products/:productId/images/:imageId/
export const deleteProductImage = (productId, imageId) =>
  api.delete(`/inventory/admin/products/${productId}/images/${imageId}/`)

// ─── Variants ────────────────────────────────────────────────────────────────

// POST /api/v1/inventory/admin/products/:productId/variants/
// body: { sku, size, color, material, attributes, price, compare_price, cost_price, is_active }
export const createVariant = (productId, payload) =>
  api.post(`/inventory/admin/products/${productId}/variants/`, payload)

// PATCH /api/v1/inventory/admin/variants/:variantId/
// productId kept in the signature for existing callers; the route does not use it.
export const updateVariant = (_productId, variantId, payload) =>
  api.patch(`/inventory/admin/variants/${variantId}/`, payload)

// Backend has no DELETE for variants: soft-delete via is_active=false.
export const deleteVariant = (_productId, variantId) =>
  api.patch(`/inventory/admin/variants/${variantId}/`, { is_active: false })

// TODO(backend): no variants list route. Variants come embedded in admin product objects.
// GET /api/v1/inventory/admin/products/:productId/variants/
export const getProductVariants = (productId) =>
  api.get(`/inventory/admin/products/${productId}/variants/`)

// ─── Stock ───────────────────────────────────────────────────────────────────

// PATCH /api/v1/inventory/admin/variants/:variantId/stock/
// body: { quantity?, low_stock_threshold? }   (ABSOLUTE quantity, not a delta)
export const updateVariantStock = (variantId, payload) =>
  api.patch(`/inventory/admin/variants/${variantId}/stock/`, payload)

// TODO(backend): no stock list route (low-stock view). -> 404
// GET /api/v1/inventory/admin/stock/
export const getStock = (params = {}) =>
  api.get('/inventory/admin/stock/', { params })
