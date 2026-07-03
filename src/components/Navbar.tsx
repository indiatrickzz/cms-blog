'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface StoredUser {
  name: string
  avatar?: string
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

// ---------------------------------------------------------------------------
// Small sub-components
// ---------------------------------------------------------------------------

function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2 group">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
      >
        <span className="text-white font-bold text-sm">B</span>
      </div>
      <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        BlogCMS
      </span>
    </Link>
  )
}

function NavLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300`}
      style={{
        backgroundColor: active ? 'var(--accent)' : 'transparent',
        color: active ? 'white' : 'var(--text-primary)',
      }}
    >
      {label}
    </Link>
  )
}

function DarkModeToggle({ darkMode, onToggle, fullLabel = false }: { darkMode: boolean; onToggle: () => void; fullLabel?: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="p-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md text-xl border"
      style={{ 
        backgroundColor: 'var(--bg-secondary)', 
        borderColor: 'var(--border)'
      }}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? '☀️' : '🌙'}
      {fullLabel && <span className="ml-2 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  )
}

function UserMenu({ user, onLogout }: { user: StoredUser; onLogout: () => void }) {
  const initials = user.avatar || user.name.charAt(0).toUpperCase()
  return (
    <div className="flex items-center space-x-3">
      <Link
        href="/admin"
        className="flex items-center space-x-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 hover:shadow-md border"
        style={{ 
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border)'
        }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
        >
          {initials}
        </div>
        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          {user.name}
        </span>
      </Link>
      <button
        type="button"
        onClick={onLogout}
        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:scale-105"
        style={{ backgroundColor: '#ef4444' }}
        aria-label="Logout"
      >
        Logout
      </button>
    </div>
  )
}

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--text-primary)' }}>
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Custom hooks
// ---------------------------------------------------------------------------

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const enabled = saved === 'true' || (!saved && prefersDark)
    setDarkMode(enabled)
    document.documentElement.classList.toggle('dark', enabled)
  }, [])

  const toggle = () => {
    const next = !darkMode
    setDarkMode(next)
    localStorage.setItem('darkMode', String(next))
    document.documentElement.classList.toggle('dark', next)
  }

  return { darkMode, toggle }
}

function useScrolled(threshold = 20) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return isScrolled
}

function useStoredUser() {
  const [user, setUser] = useState<StoredUser | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('currentUser')
    if (saved) setUser(JSON.parse(saved))

    const handleStorage = () => {
      const updated = localStorage.getItem('currentUser')
      setUser(updated ? JSON.parse(updated) : null)
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const logout = () => {
    localStorage.removeItem('currentUser')
    setUser(null)
    window.location.href = '/'
  }

  return { user, logout }
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { darkMode, toggle: toggleDarkMode } = useDarkMode()
  const isScrolled = useScrolled()
  const { user, logout } = useStoredUser()

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  const closeMenu = () => setIsOpen(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: isScrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border)' : '1px solid transparent',
        boxShadow: isScrolled ? 'var(--shadow-lg)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop bar */}
        <div className="flex items-center justify-between h-16 md:h-20">
          <Logo />

          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} {...link} active={pathname === link.href} />
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
            {user ? (
              <UserMenu user={user} onLogout={logout} />
            ) : (
              <Link
                href="/login"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:scale-105 shadow-lg"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-xl border transition-all"
            style={{ 
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border)'
            }}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <HamburgerIcon isOpen={isOpen} />
          </button>
        </div>

        {/* Mobile drawer */}
        {isOpen && (
          <div
            className="md:hidden border-t rounded-2xl mb-4 overflow-hidden transition-all duration-300"
            style={{ 
              backgroundColor: 'var(--glass-bg)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              borderColor: 'var(--border)'
            }}
          >
            <div className="p-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} {...link} active={pathname === link.href} onClick={closeMenu} />
              ))}
            </div>

            <div className="px-4 pb-4 space-y-3">
              <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} fullLabel />

              {user ? (
                <>
                  <Link
                    href="/admin"
                    onClick={closeMenu}
                    className="block w-full py-3 rounded-xl text-sm font-semibold text-center text-white transition-all"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                  >
                    Dashboard ({user.name})
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all"
                    style={{ backgroundColor: '#ef4444' }}
                    aria-label="Logout"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="block w-full py-3 rounded-xl text-sm font-semibold text-center text-white transition-all shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}