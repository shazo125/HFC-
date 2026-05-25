import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('hfc_token')
    if (token) {
      api.get('/auth/me')
        .then(r => setAdmin(r.data))
        .catch(() => localStorage.removeItem('hfc_token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('hfc_token', data.token)
    setAdmin(data.admin)
    return data
  }

  const logout = () => {
    localStorage.removeItem('hfc_token')
    setAdmin(null)
  }

  const updateProfile = async (payload) => {
    const { data } = await api.put('/auth/profile', payload)
    setAdmin(prev => ({ ...prev, ...data.admin }))
    return data
  }

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
