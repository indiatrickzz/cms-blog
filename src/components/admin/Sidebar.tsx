'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'Posts', href: '/admin/posts', icon: '📝' },
  { label: 'Categories', href: '/admin/categories', icon: '📁' },
  { label: 'Tags', href: '/admin/tags', icon: '🏷️' },
  { label: 'Media', href: '/admin/media', icon: '🖼️' },
  { label: 'Users', href: '/admin/users', icon: '👥' },
  { label: 'Comments', href: '/admin/comments', icon: '💬' },
  { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 text-white rounded-md"
      >
        {collapsed ? '✕' : '☰'}
      </button>

      <aside
        className={`fixed top-0 left-0 h-full bg-slate-900 border-r border-slate-800 transition-all duration-300 z-40 ${
          collapsed ? 'w-64' : 'w-0 lg:w-64'
        } ${collapsed ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <Link href="/admin/dashboard" className="text-xl font-bold text-white">
            Blog CMS
          </Link>
          <button
            onClick={() => setCollapsed(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setCollapsed(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span className="text-lg">🌐</span>
            View Site
          </Link>
        </div>
      </aside>

      {collapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setCollapsed(false)}
        />
      )}
    </>
  )
}
