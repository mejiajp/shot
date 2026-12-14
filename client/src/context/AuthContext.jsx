import { createContext, useContext, useState, useEffect } from 'react'
import { login, getMe, logout } from '../api/auth'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // CHECK AUTHENTICATION
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const data = await getMe()
        setUser(data)
      } catch (error) {
        console.error('Authentication check failed:', error)
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  // LOGIN
  const login = async (credentials) => {
    const response = await login(credentials)

    const userData = await getMe()
    setUser(userData)

    return response
  }

  // LOGOUT
  const logout = async () => {
    try {
      await logout()
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
