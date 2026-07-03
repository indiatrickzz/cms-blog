'use client'

import Link from 'next/link'
import { useState } from 'react'
import { posts } from '@/data/posts'
import AdminShell, { DeleteModal, PageHeader, PrimaryButton, StatusBadge } from '@/components/admin/AdminShell'

export default function AdminPostsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null)
  const [localPosts, setLocalPosts] = useState(posts)
  const [selectedPosts, setSelectedPosts] = useState<number[]>([])

  const filteredPosts = localPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: number) => {
    setLocalPosts(localPosts.filter(p => p.id !== id))
    setShowDeleteConfirm(null)
  }

  const handleBulkDelete = () => {
    setLocalPosts(localPosts.filter(p => !selectedPosts.includes(p.id)))
    setSelectedPosts([])
  }

  const toggleSelect = (id: number) => {
    setSelectedPosts(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  return (
    <AdminShell
      title="Posts"
      action={<PrimaryButton href="/admin/posts/new">+ New Post</PrimaryButton>}
    >
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete Post"
          description="Are you sure? This action cannot be undone."
          onConfirm={() => handleDelete(showDeleteConfirm)}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      <PageHeader
        title="Posts"
        subtitle={`${localPosts.length} total posts`}
        action={
          <div className="flex items-center gap-3">
            {selectedPosts.length > 0 && (
              <button
                type="button"
                onClick={handleBulkDelete}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
                aria-label={`Delete ${selectedPosts.length} selected posts`}
              >
                Delete ({selectedPosts.length})
              </button>
            )}
            <PrimaryButton href="/admin/posts/new">+ New Post</PrimaryButton>
          </div>
        }
      />

      {/* Mini stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total',     value: localPosts.length,                                              color: '#6366f1' },
          { label: 'Published', value: localPosts.filter(p => p.status === 'published').length,        color: '#10b981' },
          { label: 'Drafts',    value: localPosts.filter(p => p.status === 'draft').length,            color: '#f59e0b' },
          { label: 'Views',     value: localPosts.reduce((s, p) => s + p.views, 0).toLocaleString(),   color: '#06b6d4' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search & filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search posts…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'published', 'draft'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                statusFilter === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 text-left w-10">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded accent-indigo-600"
                    onChange={(e) => setSelectedPosts(e.target.checked ? localPosts.map(p => p.id) : [])}
                    checked={selectedPosts.length === localPosts.length && localPosts.length > 0}
                  />
                </th>
                {['Post', 'Category', 'Status', 'Date', 'Views', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 ${i === 1 ? 'hidden md:table-cell' : ''} ${i === 3 ? 'hidden sm:table-cell' : ''} ${i === 4 ? 'hidden lg:table-cell' : ''}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <p className="text-slate-400 mb-3">No posts found</p>
                    <PrimaryButton href="/admin/posts/new">Create your first post</PrimaryButton>
                  </td>
                </tr>
              ) : filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded accent-indigo-600" checked={selectedPosts.includes(post.id)} onChange={() => toggleSelect(post.id)} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900">{post.title}</div>
                        <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">{post.excerpt}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-violet-100 text-violet-700">{post.category}</span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500 hidden sm:table-cell">{post.date}</td>
                  <td className="px-5 py-4 text-sm text-slate-500 hidden lg:table-cell">{post.views.toLocaleString()}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/blog/${post.slug}`} className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" aria-label={`View ${post.title}`}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </Link>
                      <Link href={`/admin/posts/${post.id}`} className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" aria-label={`Edit ${post.title}`}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </Link>
                      <button type="button" onClick={() => setShowDeleteConfirm(post.id)} className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors" aria-label={`Delete ${post.title}`}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  )
}
