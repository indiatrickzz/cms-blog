'use client'

import Link from 'next/link'
import { useState } from 'react'
import RichTextEditor from '@/components/RichTextEditor'
import MediaSelector from '@/components/admin/MediaSelector'
import { categories, tags } from '@/data/posts'
import AdminShell from '@/components/admin/AdminShell'

export default function NewPostPage() {
  const [post, setPost] = useState({
    title: '', content: '', excerpt: '', category: '', tags: [] as string[], status: 'draft' as 'draft' | 'published', image: '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [showMediaSelector, setShowMediaSelector] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleTagToggle = (tag: string) => {
    setPost(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
    }))
  }

  const handleSave = () => {
    if (!post.title) {
      alert('Please enter a title')
      return
    }
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 5000)
    }, 1000)
  }

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: '📊' },
    { href: '/admin/posts', label: 'Posts', icon: '📝' },
    { href: '/admin/categories', label: 'Categories', icon: '📁' },
    { href: '/admin/tags', label: 'Tags', icon: '🏷️' },
    { href: '/admin/media', label: 'Media', icon: '🖼️' },
    { href: '/admin/users', label: 'Users', icon: '👥' },
    { href: '/admin/comments', label: 'Comments', icon: '💬' },
    { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
  ]

  // Preview Modal — full screen, no AdminShell wrapper needed
  if (showPreview) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 flex justify-between h-14 items-center">
            <div className="flex items-center gap-3">
              <span className="text-base font-bold text-slate-900">Post Preview</span>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">Draft</span>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setShowPreview(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
                ← Back to Editor
              </button>
              <button type="button" onClick={handleSave}
                className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                style={{ backgroundColor: '#6366f1' }}>
                Publish Now
              </button>
            </div>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: '#6366f1' }}>
              {post.category || 'Uncategorized'}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-slate-900">
            {post.title || 'Untitled Post'}
          </h1>
          <div className="flex items-center mb-8 text-slate-500">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-3" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>A</div>
            <div>
              <div className="font-medium text-slate-800">Admin User</div>
              <div className="text-sm">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
          </div>
          {post.image && (
            <div className="relative h-[400px] rounded-2xl overflow-hidden mb-8">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}
          {post.excerpt && (
            <div className="text-xl mb-8 p-6 rounded-xl bg-slate-50 text-slate-600">{post.excerpt}</div>
          )}
          <div className="prose prose-lg max-w-none text-slate-800"
            dangerouslySetInnerHTML={{ __html: post.content || '<p class="text-slate-400">No content yet…</p>' }} />
          {post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-sm rounded-full bg-slate-100 text-slate-600">#{tag}</span>
              ))}
            </div>
          )}
        </article>
      </div>
    )
  }

  const inputCls = 'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800'

  return (
    <AdminShell title="New Post" action={
      <button type="button" onClick={handleSave} disabled={saving}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50 transition-all hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
        {saving ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Saving…</> : post.status === 'published' ? 'Publish Now' : 'Save Draft'}
      </button>
    }>
      {/* Success banner */}
      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-700 font-medium text-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            Post saved as draft!
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setShowPreview(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">Preview</button>
            <Link href="/admin/posts" className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors">View All Posts</Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main editor */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Title *</label>
              <input type="text" value={post.title} onChange={(e) => setPost({...post, title: e.target.value})}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-lg outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-900"
                placeholder="Enter post title…" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Excerpt</label>
              <textarea value={post.excerpt} onChange={(e) => setPost({...post, excerpt: e.target.value})}
                className={inputCls + ' resize-none'} rows={3} placeholder="Brief description of your post…" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Content</label>
              <RichTextEditor value={post.content} onChange={(content) => setPost({...post, content})} />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Publish */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Publish</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
                <select value={post.status} onChange={(e) => setPost({...post, status: e.target.value as 'draft' | 'published'})} className={inputCls}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              <button type="button" onClick={handleSave} disabled={saving}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50 transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                {saving ? 'Saving…' : post.status === 'published' ? 'Publish Now' : 'Save Draft'}
              </button>
              <button type="button" onClick={() => { if (!post.title) { alert('Please enter a title first'); return } setShowPreview(true) }}
                className="w-full py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                Preview Post
              </button>
              <p className="text-xs text-center text-slate-400">
                {post.status === 'published' ? 'Visible to all visitors' : 'Save as draft to preview later'}
              </p>
            </div>
          </div>

          {/* Category */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-3">Category</h3>
            <select value={post.category} onChange={(e) => setPost({...post, category: e.target.value})} className={inputCls}>
              <option value="">Select category</option>
              {categories.map((cat) => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
            </select>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button key={tag} type="button" onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${post.tags.includes(tag) ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  aria-label={post.tags.includes(tag) ? `Remove tag ${tag}` : `Add tag ${tag}`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900">Featured Image</h3>
              <button type="button" onClick={() => setShowMediaSelector(true)}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                + From Media
              </button>
            </div>
            {post.image ? (
              <div className="relative rounded-xl overflow-hidden mb-3">
                <img src={post.image} alt="Featured" className="w-full h-36 object-cover"
                  onError={(e) => (e.target as HTMLImageElement).style.display = 'none'} />
                <button type="button" onClick={() => setPost({ ...post, image: '' })}
                  className="absolute top-2 right-2 w-7 h-7 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center mb-3">
                <span className="text-3xl block mb-1">🖼️</span>
                <p className="text-xs text-slate-400">No image selected</p>
              </div>
            )}
            <input type="text" value={post.image} onChange={(e) => setPost({ ...post, image: e.target.value })}
              className={inputCls} placeholder="Or paste image URL…" />
          </div>

          {/* Media Selector Modal */}
          {showMediaSelector && (
            <MediaSelector
              onSelect={(url) => { setPost({ ...post, image: url }); setShowMediaSelector(false) }}
              onClose={() => setShowMediaSelector(false)}
              currentImage={post.image}
            />
          )}
        </div>
      </div>
    </AdminShell>
  )
}