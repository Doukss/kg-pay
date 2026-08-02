import { createContext, useContext, useEffect, useState } from 'react'
import { getSession, login as apiLogin, register as apiRegister, logout as apiLogout } from '../features/auth/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [tenant, setTenant] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSession()
      .then(setTenant)
      .catch(() => setTenant(null))
      .finally(() => setLoading(false))
  }, [])

  async function login(credentials) {
    const session = await apiLogin(credentials)
    setTenant(session)
    return session
  }

  async function register(payload) {
    const session = await apiRegister(payload)
    setTenant(session)
    return session
  }

  function logout() {
    apiLogout()
    setTenant(null)
  }

  const value = { tenant, loading, isAuthenticated: !!tenant, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans un <AuthProvider>')
  return ctx
}
