import { createContext, useContext, useState, useEffect } from 'react'
import { loginAdmin, logoutAdmin, getAdminMe } from '../api/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate on mount
  useEffect(() => {
    const token = localStorage.getItem('admin_access')
    if (token) {
      getAdminMe()
        .then(({ data }) => setAdmin(data))
        .catch(() => {
          localStorage.removeItem('admin_access')
          localStorage.removeItem('admin_refresh')
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const { data } = await loginAdmin(email, password)
    localStorage.setItem('admin_access', data.access)
    localStorage.setItem('admin_refresh', data.refresh)
    setAdmin(data.admin)
    return data
  }

  const logout = async () => {
    try {
      await logoutAdmin()
    } finally {
      localStorage.removeItem('admin_access')
      localStorage.removeItem('admin_refresh')
      setAdmin(null)
    }
  }

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}