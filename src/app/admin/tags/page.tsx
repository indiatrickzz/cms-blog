'use client'

import { useState } from 'react'
import { tags as initialTags, posts } from '@/data/posts'
import AdminShell, { DeleteModal, PageHeader, PrimaryButton } from '@/components/admin/AdminShell'

export default function TagsPage() {
  const [showAdd, setShowAdd] = useState(false)
  const [newTag, setNewTag] = useState('')
  const [allTags, setAllTags] = useState(initialTags)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const handleAdd = () => {
    if (newTag && !allTags.includes(newTag)) {
      setAllTags([...allTags, newTag])
      setNewTag('')
      setShowAdd(false)
    }
  }

  const handleDelete = (tag: string) => {
    setAllTags(allTags.filter(t => t !== tag))
    setShowDeleteConfirm(null)
  }

  const getTagCount = (tag: string) => posts.filter(p => p.tags.includes(tag)).length

  return (
    <AdminShell title="Tags" action={<PrimaryButton onClick={() => setShowAdd(!showAdd)}>+ Add Tag</PrimaryButton>}>
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete Tag"
          description={`Delete "#${showDeleteConfirm}"? This cannot be undone.`}
          onConfirm={() => handleDelete(showDeleteConfirm)}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      <PageHeader title="Tags" subtitle={`${allTags.length} tags`} action={<PrimaryButton onClick={() => setShowAdd(!showAdd)}>+ Add Tag</PrimaryButton>} />

      {showAdd && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 flex gap-3">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Tag name…"
            className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800"
          />
          <PrimaryButton onClick={handleAdd}>Add</PrimaryButton>
          <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Cancel</button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total',      value: allTags.length,                                    color: '#6366f1' },
          { label: 'With Posts', value: allTags.filter(t => getTagCount(t) > 0).length,    color: '#10b981' },
          { label: 'Unused',     value: allTags.filter(t => getTagCount(t) === 0).length,  color: '#f59e0b' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        {allTags.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <p className="text-4xl mb-3">🏷️</p>
            <p>No tags yet. Add your first tag!</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {allTags.map((tag) => {
              const count = getTagCount(tag)
              return (
                <div key={tag} className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors">
                  <span className="text-sm font-medium text-slate-700">#{tag}</span>
                  <span className="text-xs text-slate-400">({count})</span>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(tag)}
                    className="w-5 h-5 rounded-full bg-red-100 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center text-xs font-bold transition-colors opacity-0 group-hover:opacity-100"
                    aria-label={`Delete tag ${tag}`}
                  >
                    ×
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AdminShell>
  )
}
