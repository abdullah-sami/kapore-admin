import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ allowedRoles }) {
  const { admin, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <span className="text-muted text-sm">Loading…</span>
      </div>
    )
  }

  if (!admin) return <Navigate to="/login" replace />

  if (allowedRoles && !allowedRoles.includes(admin.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}