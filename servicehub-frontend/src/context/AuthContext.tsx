import {useContext, createContext, useState,  type ReactNode,} from 'react'

import type { AuthUser, UserRole } from '../types/auth.types'
import { demoUsers } from '../config/auth.config'

interface AuthContextType {
  user: AuthUser | null
  login: (email: string) => boolean
  logout: () => void
  switchRole: (role: UserRole) => void
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const login = (email: string): boolean => {
    const matchedUser = demoUsers.find(
      (demoUser) =>
        demoUser.email.toLowerCase() === email.toLowerCase()
    )

    if (!matchedUser) {
      return false
    }

    setUser(matchedUser)
    return true
  }

  const logout = () => {
    setUser(null)
  }

  const switchRole = (role: UserRole) => {
    const matchedUser = demoUsers.find(
      (demoUser) => demoUser.role === role
    )

    if (matchedUser) {
      setUser(matchedUser)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, switchRole }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
export { useAuth, AuthContext }
