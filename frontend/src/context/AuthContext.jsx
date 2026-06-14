import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('mhf_token')
    const storedUser = localStorage.getItem('mhf_user')

    if (token && storedUser) {
      setUser(JSON.parse(storedUser))
    }

    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', {
      email,
      password
    })

    localStorage.setItem('mhf_token', data.token)
    localStorage.setItem(
      'mhf_user',
      JSON.stringify(data.user)
    )

    setUser(data.user)

    return data
  }

  const register = async (
    username,
    email,
    password
  ) => {
    const { data } = await api.post('/auth/register', {
      username,
      email,
      password
    })

    localStorage.setItem('mhf_token', data.token)
    localStorage.setItem(
      'mhf_user',
      JSON.stringify(data.user)
    )

    setUser(data.user)

    return data
  }

  const logout = () => {
    localStorage.removeItem('mhf_token')
    localStorage.removeItem('mhf_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export default AuthContext
