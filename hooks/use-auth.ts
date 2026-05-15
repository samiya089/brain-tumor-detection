"use client"

import { createContext, useContext, useState, useEffect, ReactNode, JSX } from 'react'
import { generateMockToken, validateToken, removeAuthToken, isAuthenticated } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import type { ReactElement } from 'react'

interface AuthContextType {
  isAuthenticated: boolean
  userEmail: string | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

type FCWithChildren = (props: { children: ReactNode }) => ReactElement

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

const AuthProvider: FCWithChildren = ({ children }: AuthProviderProps) => {

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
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
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock validation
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
    removeAuthToken()
    setIsAuthenticated(false)
    setUserEmail(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, userEmail, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  ) as JSX.Element
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
