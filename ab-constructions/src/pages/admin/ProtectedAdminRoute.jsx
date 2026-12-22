import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { adminMe } from '../../services/api'

function ProtectedAdminRoute({ children }) {
  const [state, setState] = useState({ loading: true, authenticated: false })

  useEffect(() => {
    let active = true
    adminMe()
      .then(() => active && setState({ loading: false, authenticated: true }))
      .catch(() => active && setState({ loading: false, authenticated: false }))
    return () => { active = false }
  }, [])

  if (state.loading) return <div className="admin-loading">Checking session…</div>
  return state.authenticated ? children : <Navigate to="/admin/login" replace />
}

export default ProtectedAdminRoute
