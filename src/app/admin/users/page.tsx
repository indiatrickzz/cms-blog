'use client'

import { useState } from 'react'
import AdminShell, { DeleteModal, PageHeader, PrimaryButton, StatusBadge } from '@/components/admin/AdminShell'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  avatar: string
}

export default function UsersPage() {
  const [showAdd, setShowAdd] = useState(false)
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'Admin User', email: 'admin@blog.com', role: 'admin', avatar: 'A' },
    { id: 2, name: 'Editor User', email: 'editor@blog.com', role: 'editor', avatar: 'E' },
  ])
  const [newUser, setNewUser] = useState<{ name: string; email: string; role: User['role'] }>({ name: '', email: '', role: 'editor' })
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [editForm, setEditForm] = useState<{ name: string; email: string; role: User['role'] }>({ name: '', email: '', role: 'editor' })
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null)

  const roleColors: Record<string, string> = {
    admin: '#ede9fe',
    editor: '#dbeafe',
    viewer: '#d1fae5',
  }
  const roleTextColors: Record<string, string> = {
    admin: '#6d28d9',
    editor: '#1d4ed8',
    viewer: '#065f46',
  }

  const handleAdd = () => {
    if (newUser.name && newUser.email) {
      setUsers([...users, { ...newUser, id: users.length + 1, avatar: newUser.name.charAt(0).toUpperCase() }])
      setNewUser({ name: '', email: '', role: 'editor' })
      setShowAdd(false)
    }
  }

  const handleSaveEdit = () => {
    if (editingUser && editForm.name && editForm.email) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, name: editForm.name, email: editForm.email, role: editForm.role } : u))
      setEditingUser(null)
    }
  }

  const handleDelete = (id: number) => {
    setUsers(users.filter(u => u.id !== id))
    setShowDeleteConfirm(null)
  }

  const inputCls = 'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800'

  return (
    <AdminShell title="Users" action={<PrimaryButton onClick={() => { setShowAdd(!showAdd); setEditingUser(null) }}>+ Add User</PrimaryButton>}>
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete User"
          description="Are you sure? This cannot be undone."
          onConfirm={() => handleDelete(showDeleteConfirm)}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setEditingUser(null)}>
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Edit User</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
                <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className={inputCls} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                <select value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value as 'admin' | 'editor' | 'viewer'})} className={inputCls}>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <PrimaryButton onClick={handleSaveEdit} className="flex-1 justify-center">Save Changes</PrimaryButton>
              <button type="button" onClick={() => setEditingUser(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <PageHeader
        title="Users"
        subtitle={`${users.length} users`}
        action={<PrimaryButton onClick={() => { setShowAdd(!showAdd); setEditingUser(null) }}>+ Add User</PrimaryButton>}
      />

      {showAdd && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h3 className="font-semibold text-slate-900 mb-4">New User</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
              <input type="text" value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input type="email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
              <select value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value as 'admin' | 'editor' | 'viewer'})} className={inputCls}>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <PrimaryButton onClick={handleAdd}>Save</PrimaryButton>
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total',  value: users.length,                              color: '#6366f1' },
          { label: 'Admins', value: users.filter(u => u.role === 'admin').length, color: '#8b5cf6' },
          { label: 'Others', value: users.filter(u => u.role !== 'admin').length, color: '#10b981' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {['User', 'Email', 'Role', 'Actions'].map((h, i) => (
                <th key={h} className={`px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 ${i === 1 ? 'hidden md:table-cell' : ''}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                      {user.avatar}
                    </div>
                    <span className="font-semibold text-sm text-slate-900">{user.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-slate-500 hidden md:table-cell">{user.email}</td>
                <td className="px-5 py-4"><StatusBadge status={user.role} /></td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditingUser(user); setEditForm({ name: user.name, email: user.email, role: user.role }) }}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" aria-label={`Edit ${user.name}`}>
                      Edit
                    </button>
                    <button type="button" onClick={() => setShowDeleteConfirm(user.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:text-red-500 hover:bg-red-50 transition-colors" aria-label={`Delete ${user.name}`}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  )
}
