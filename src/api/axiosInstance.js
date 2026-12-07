import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://kaporebackend.com/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach admin access token to every request
api.interceptors.request.use(
  (config) => {
    // Do not attach token for login or refresh endpoints
    if (
      config.url.includes('/admin/auth/login/') ||
      config.url.includes('/admin/auth/refresh/')
    ) {
      return config
    }
    const token = localStorage.getItem('admin_access')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Auto-refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      // Do NOT refresh for login or refresh endpoints
      if (
        originalRequest.url.includes('/admin/auth/login/') ||
        originalRequest.url.includes('/admin/auth/refresh/')
      ) {
        return Promise.reject(error)
      }

      originalRequest._retry = true

      const refreshToken = localStorage.getItem('admin_refresh')
      if (!refreshToken) {
        localStorage.clear()
        window.location.href = '/storehouse/login'
        return Promise.reject(error)
      }

      try {
        const { data } = await axios.post(`${BASE_URL}/admin/auth/refresh/`, {
          refresh: refreshToken,
        })
        localStorage.setItem('admin_access', data.access)
        originalRequest.headers.Authorization = `Bearer ${data.access}`
        return api(originalRequest)
      } catch {
        localStorage.clear()
        window.location.href = '/storehouse/login'
        return Promise.reject(error)
      }
    }

    return Promise.reject(error)
  },
)

export default api







