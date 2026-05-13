"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
  phone: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (phone: string, name?: string, email?: string, id?: any) => void
  logout: () => void
  isAuthenticated: boolean
  updateProfile: (name: string, email: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Error parsing stored user:", error)
        localStorage.removeItem("user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = (phone: string, name?: string, email?: string, id?: any) => {
    const newUser: User = {
      id: id || Date.now().toString(),
      name: name || "",
      email: email || "",
      phone,
      createdAt: new Date().toISOString(),
    }

    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
  }

  const updateProfile = (name: string, email: string) => {
    if (user) {
      const updatedUser = { ...user, name, email }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
