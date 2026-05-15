"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { generateMockToken, validateToken, removeAuthToken } from '@/lib/auth'
import { useRouter } from 'next/navigation'

interface AuthContextType {
  isAuthenticated: boolean
  userEmail: string | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Initial auth check (localStorage only available client-side)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('neurascan_auth_token')
      if (token && validateToken(token)) {
        try {
          const payload = JSON.parse(atob(token))
          setIsAuthenticated(true)
          setUserEmail(payload.email)
        } catch {
          removeAuthToken()
        }
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    if (!email || !password || !email.includes('@')) {
      return false
    }

    const token = generateMockToken(email)
    localStorage.setItem('neurascan_auth_token', token)
    setIsAuthenticated(true)
    setUserEmail(email)
    return true
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      removeAuthToken()
    }
    setIsAuthenticated(false)
    setUserEmail(null)
    router.push('/login')
  }

  const value: AuthContextType = {
    isAuthenticated,
    userEmail,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
