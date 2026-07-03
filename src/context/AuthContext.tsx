'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  avatar: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isAuthenticated: boolean
  isAdmin: boolean
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// In production, these would be in a database with bcrypt hashed passwords
const users: User[] = [
  { id: 1, name: 'Admin User', email: 'admin@blog.com', role: 'admin', avatar: 'A' },
  { id: 2, name: 'Editor User', email: 'editor@blog.com', role: 'editor', avatar: 'E' },
  { id: 3, name: 'Viewer User', email: 'viewer@blog.com', role: 'viewer', avatar: 'V' },
]

// Simple hash function for demo purposes (use bcrypt in production)
function simpleHash(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(16)
}

const passwordHashes: Record<string, string> = {
  'admin@blog.com': simpleHash('admin123'),
  'editor@blog.com': simpleHash('editor123'),
  'viewer@blog.com': simpleHash('viewer123'),
}

// Generate a random session token
function generateSessionToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

// Validate email format
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Rate limiting: track login attempts
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>()
const MAX_LOGIN_ATTEMPTS = 5
const LOCKOUT_DURATION = 15 * 60 * 1000 // 15 minutes

function checkRateLimit(email: string): boolean {
  const now = Date.now()
  const record = loginAttempts.get(email)
  
  if (!record) return true
  
  if (now - record.lastAttempt > LOCKOUT_DURATION) {
    loginAttempts.delete(email)
    return true
  }
  
  return record.count < MAX_LOGIN_ATTEMPTS
}

function recordLoginAttempt(email: string, success: boolean) {
  const now = Date.now()
  const record = loginAttempts.get(email)
  
  if (success) {
    loginAttempts.delete(email)
    return
  }
  
  if (record && now - record.lastAttempt < LOCKOUT_DURATION) {
    record.count++
    record.lastAttempt = now
  } else {
    loginAttempts.set(email, { count: 1, lastAttempt: now })
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Validate stored session on mount
    try {
      const saved = localStorage.getItem('currentUser')
      const token = sessionStorage.getItem('authToken')
      
      if (saved && token) {
        const parsed = JSON.parse(saved)
        // Basic validation: ensure it's a valid user object
        if (parsed && parsed.id && parsed.email && parsed.name) {
          setUser(parsed)
        } else {
          // Invalid data, clear it
          localStorage.removeItem('currentUser')
          sessionStorage.removeItem('authToken')
        }
      } else if (saved && !token) {
        // Token missing but user data exists — clear inconsistent state
        localStorage.removeItem('currentUser')
      }
    } catch {
      localStorage.removeItem('currentUser')
      sessionStorage.removeItem('authToken')
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Input validation
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' }
    }
    
    if (!isValidEmail(email)) {
      return { success: false, error: 'Invalid email format' }
    }
    
    if (password.length < 6) {
      return { success: false, error: 'Invalid credentials' }
    }

    // Rate limiting check
    if (!checkRateLimit(email)) {
      return { success: false, error: 'Too many login attempts. Please try again in 15 minutes.' }
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const foundUser = users.find(u => u.email === email)
    const storedHash = passwordHashes[email]
    const inputHash = simpleHash(password)
    
    if (foundUser && storedHash === inputHash) {
      // Generate session token
      const token = generateSessionToken()
      
      // Store user data (minimal — no password or sensitive info)
      const safeUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        avatar: foundUser.avatar,
      }
      
      setUser(safeUser)
      localStorage.setItem('currentUser', JSON.stringify(safeUser))
      sessionStorage.setItem('authToken', token)
      
      recordLoginAttempt(email, true)
      return { success: true }
    }
    
    recordLoginAttempt(email, false)
    return { success: false, error: 'Invalid email or password' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
    sessionStorage.removeItem('authToken')
  }

  const isAuthenticated = !!user
  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}