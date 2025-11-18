import { createContext, useContext, useState, useEffect } from 'react'
import api from '@/utils/api'
import { ENDPOINTS } from '@/types/constants'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        const userId = localStorage.getItem('userId')
        if (token && userId) {
          const response = await api.get(ENDPOINTS.AUTH.PROFILE, {
            params: { userId }
          })
          setUser(response.data)
        }
      } catch (err) {
        console.error('Auth check failed:', err)
        localStorage.removeItem('token')
        localStorage.removeItem('userId')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const response = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password })
      const { token, user } = response.data
      localStorage.setItem('token', token)
      localStorage.setItem('userId', user.userId)
      setUser(user)
      return response.data
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const register = async (email, password, name, userType) => {
    setLoading(true)
    setError(null)
    try {
      const response = await api.post(ENDPOINTS.AUTH.REGISTER, {
        email,
        password,
        username: name,
        userType,
      })
      const { token, user } = response.data
      localStorage.setItem('token', token)
      localStorage.setItem('userId', user.userId)
      setUser(user)
      return response.data
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    setUser(null)
    setError(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
