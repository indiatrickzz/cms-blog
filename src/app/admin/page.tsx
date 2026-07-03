'use client'

import Link from 'next/link'
import { posts, categories } from '@/data/posts'
import { CommentProvider, useComments } from '@/context/CommentContext'
import { ContactProvider, useContact } from '@/context/ContactContext'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import AdminShell, { StatCard, PrimaryButton } from '@/components/admin/AdminShell'

// ---------------------------------------------------------------------------
// Quick-action card
// ---------------------------------------------------------------------------

interface QuickLink { href: string; label: string; description: string; badge?: number }

function QuickActionCard({ item }: { item: QuickLink }) {
  return (
    <Link
      href={item.href}
      className="group relative bg-white rounded-2xl border border-slate-200 p-5 flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: 'linear-gradient(135deg, #6366f108, #a855f708)' }} />

      <div className="relative flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-slate-900">{item.label}</h3>
          {item.badge != null && item.badge > 0 && (
            <span className="min-w-[22px] h-5 px-1.5 rounded-full text-xs font-bold text-white flex items-center justify-center bg-red-500">
              {item.badge}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500">{item.description}</p>
        <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-indigo-600 group-hover:gap-2 transition-all">
          Open
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

// ---------------------------------------------------------------------------
// Dashboard content
// ---------------------------------------------------------------------------

function DashboardContent() {
  const { comments } = useComments()
  const { messages, unreadCount } = useContact()
  const { user } = useAuth()

  const pendingComments = comments.filter((c) => c.status === 'pending').length
  const totalViews = posts.reduce((sum, p) => sum + p.views, 0)

  const stats = [
    { label: 'Total Posts',  value: posts.length,                                    color: '#6366f1',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> },
    { label: 'Published',    value: posts.filter((p) => p.status === 'published').length, color: '#10b981',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><polyline points="20 6 9 17 4 12"/></svg> },
    { label: 'Categories',   value: categories.length,                               color: '#f59e0b',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg> },
    { label: 'Comments',     value: comments.length,                                 color: '#8b5cf6',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
    { label: 'Messages',     value: messages.length,                                 color: '#ec4899',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
    { label: 'Total Views',  value: totalViews.toLocaleString(),                     color: '#06b6d4',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> },
  ]

  const quickLinks: QuickLink[] = [
    { href: '/admin/posts',      label: 'Posts',      description: 'Create and manage blog posts',  badge: 0 },
    { href: '/admin/categories', label: 'Categories', description: 'Organize your content' },
    { href: '/admin/tags',       label: 'Tags',       description: 'Manage content tags' },
    { href: '/admin/media',      label: 'Media',      description: 'Upload and manage files' },
    { href: '/admin/users',      label: 'Users',      description: 'User management' },
    { href: '/admin/comments',   label: 'Comments',   description: `${pendingComments} pending approval`, badge: pendingComments },
    { href: '/admin/contact',    label: 'Contact',    description: `${unreadCount} unread messages`,      badge: unreadCount },
    { href: '/admin/settings',   label: 'Settings',   description: 'Configure your site' },
  ]

  return (
    <AdminShell
      title="Dashboard"
      action={<PrimaryButton href="/admin/posts/new">+ New Post</PrimaryButton>}
    >
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.name || 'Admin'} 👋
        </h1>
        <p className="mt-1 text-sm text-slate-500">Here&apos;s what&apos;s happening with your blog today.</p>
      </div>

      {/* Alert banners */}
      {(unreadCount > 0 || pendingComments > 0) && (
        <div className="mb-6 space-y-2">
          {unreadCount > 0 && (
            <Link href="/admin/contact"
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors">
              <span className="text-sm font-medium text-blue-800">
                📬 {unreadCount} unread message{unreadCount > 1 ? 's' : ''}
              </span>
              <span className="text-xs font-semibold text-blue-600">View →</span>
            </Link>
          )}
          {pendingComments > 0 && (
            <Link href="/admin/comments"
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors">
              <span className="text-sm font-medium text-amber-800">
                💬 {pendingComments} comment{pendingComments > 1 ? 's' : ''} pending approval
              </span>
              <span className="text-xs font-semibold text-amber-600">Review →</span>
            </Link>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} icon={s.icon} color={s.color} />
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((item) => (
            <QuickActionCard key={item.href} item={item} />
          ))}
        </div>
      </div>
    </AdminShell>
  )
}

// ---------------------------------------------------------------------------
// Page export
// ---------------------------------------------------------------------------

export default function AdminDashboard() {
  return (
    <AuthProvider>
      <ContactProvider>
        <CommentProvider>
          <DashboardContent />
        </CommentProvider>
      </ContactProvider>
    </AuthProvider>
  )
}
