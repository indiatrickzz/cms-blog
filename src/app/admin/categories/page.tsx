'use client'

import { useState } from 'react'
import { categories as initialCategories, posts } from '@/data/posts'
import AdminShell, { DeleteModal, PageHeader, PrimaryButton } from '@/components/admin/AdminShell'

interface Category {
  name: string
  slug: string
  color: string
}

export default function CategoriesPage() {
  const [showAdd, setShowAdd] = useState(false)
  const [newCategory, setNewCategory] = useState({ name: '', slug: '' })
  const [allCategories, setAllCategories] = useState<Category[]>(initialCategories)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [editForm, setEditForm] = useState({ name: '', slug: '', color: '' })
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const colorOptions = [
    { value: 'bg-blue-500', label: 'Blue' },
    { value: 'bg-purple-500', label: 'Purple' },
    { value: 'bg-green-500', label: 'Green' },
    { value: 'bg-orange-500', label: 'Orange' },
    { value: 'bg-red-500', label: 'Red' },
    { value: 'bg-cyan-500', label: 'Cyan' },
    { value: 'bg-pink-500', label: 'Pink' },
    { value: 'bg-indigo-500', label: 'Indigo' },
  ]

  const handleAdd = () => {
    if (newCategory.name && newCategory.slug) {
      setAllCategories([...allCategories, { ...newCategory, color: 'bg-indigo-500' }])
      setNewCategory({ name: '', slug: '' })
      setShowAdd(false)
    }
  }

  const handleSaveEdit = () => {
    if (editingCategory && editForm.name && editForm.slug) {
      setAllCategories(allCategories.map(c => 
        c.slug === editingCategory.slug 
          ? { ...c, name: editForm.name, slug: editForm.slug, color: editForm.color }
          : c
      ))
      setEditingCategory(null)
      setEditForm({ name: '', slug: '', color: '' })
    }
  }

  const handleDelete = (slug: string) => {
    setAllCategories(allCategories.filter(c => c.slug !== slug))
    setShowDeleteConfirm(null)
  }

  const getCount = (slug: string) => posts.filter(p => p.category === slug).length

  const inputCls = 'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800'

  return (
    <AdminShell title="Categories" action={<PrimaryButton onClick={() => { setShowAdd(!showAdd); setEditingCategory(null) }}>+ Add Category</PrimaryButton>}>
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete Category"
          description={`Delete "${showDeleteConfirm}"? This cannot be undone.`}
          onConfirm={() => handleDelete(showDeleteConfirm)}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      {/* Edit modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setEditingCategory(null)}>
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Edit Category</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
                <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
                <input type="text" value={editForm.slug} onChange={(e) => setEditForm({...editForm, slug: e.target.value})} className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Color</label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((opt) => (
                    <button key={opt.value} type="button" onClick={() => setEditForm({...editForm, color: opt.value})}
                      className={`w-8 h-8 rounded-full transition-all hover:scale-110 ${opt.value} ${editForm.color === opt.value ? 'ring-2 ring-offset-2 ring-indigo-500' : ''}`}
                      aria-label={`Select color ${opt.label}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <PrimaryButton onClick={handleSaveEdit} className="flex-1 justify-center">Save Changes</PrimaryButton>
              <button type="button" onClick={() => setEditingCategory(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <PageHeader
        title="Categories"
        subtitle={`${allCategories.length} categories`}
        action={<PrimaryButton onClick={() => { setShowAdd(!showAdd); setEditingCategory(null) }}>+ Add Category</PrimaryButton>}
      />

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h3 className="font-semibold text-slate-900 mb-4">New Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
              <input type="text" value={newCategory.name} placeholder="Category name"
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
              <input type="text" value={newCategory.slug} placeholder="category-slug"
                onChange={(e) => setNewCategory({...newCategory, slug: e.target.value})}
                className={inputCls} />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <PrimaryButton onClick={handleAdd}>Save</PrimaryButton>
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total',       value: allCategories.length,                                    color: '#6366f1' },
          { label: 'With Posts',  value: allCategories.filter(c => getCount(c.slug) > 0).length,  color: '#10b981' },
          { label: 'Empty',       value: allCategories.filter(c => getCount(c.slug) === 0).length, color: '#f59e0b' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {allCategories.map((cat) => {
          const count = getCount(cat.slug)
          return (
            <div key={cat.slug} className="group bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${cat.color} rounded-xl flex items-center justify-center text-white text-lg font-bold shadow group-hover:scale-105 transition-transform`}>
                  {cat.name.charAt(0)}
                </div>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => { setEditingCategory(cat); setEditForm({ name: cat.name, slug: cat.slug, color: cat.color }) }}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" aria-label={`Edit ${cat.name}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button type="button" onClick={() => setShowDeleteConfirm(cat.slug)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors" aria-label={`Delete ${cat.name}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-slate-900">{cat.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{cat.slug}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <span className="text-sm text-slate-500">{count} post{count !== 1 ? 's' : ''}</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${count > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {count > 0 ? 'Active' : 'Empty'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </AdminShell>
  )
}
