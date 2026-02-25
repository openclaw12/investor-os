"use client"

import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { apiFetch, ApiError } from "@/lib/api-client"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  subscriptionTier: string
  company?: string
  phone?: string
}

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  company?: string
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    loading: true,
  })

  // Check for existing session on mount
  useEffect(() => {
    const stored = localStorage.getItem("ios_token")
    if (stored) {
      apiFetch<{ user: User }>("/api/auth/me", { token: stored })
        .then((data) => {
          setState({ user: data.user, token: stored, loading: false })
        })
        .catch(() => {
          localStorage.removeItem("ios_token")
          setState({ user: null, token: null, loading: false })
        })
    } else {
      setState((s) => ({ ...s, loading: false }))
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiFetch<{ user: User; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
    localStorage.setItem("ios_token", data.token)
    setState({ user: data.user, token: data.token, loading: false })
  }, [])

  const register = useCallback(async (regData: RegisterData) => {
    const data = await apiFetch<{ user: User; token: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(regData),
    })
    localStorage.setItem("ios_token", data.token)
    setState({ user: data.user, token: data.token, loading: false })
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiFetch("/api/auth/logout", {
        method: "POST",
        token: state.token || undefined,
      })
    } catch {
      // Ignore logout errors
    }
    localStorage.removeItem("ios_token")
    setState({ user: null, token: null, loading: false })
  }, [state.token])

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
