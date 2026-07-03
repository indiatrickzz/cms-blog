'use client'

import { useState } from 'react'
import { ContactProvider, useContact } from '@/context/ContactContext'
import AdminShell, { DeleteModal, PageHeader, StatusBadge } from '@/components/admin/AdminShell'

function ContactContent() {
  const { messages, markAsRead, markAsReplied, deleteMessage, unreadCount } = useContact()
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null)
  const [filter, setFilter] = useState<'all' | 'unread' | 'read' | 'replied'>('all')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null)

  const filteredMessages = filter === 'all' ? messages : messages.filter(m => m.status === filter)

  const selected = messages.find(m => m.id === selectedMessage)

  return (
    <AdminShell title="Contact">
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete Message"
          description="Are you sure? This cannot be undone."
          onConfirm={() => { deleteMessage(showDeleteConfirm); setShowDeleteConfirm(null); if (selectedMessage === showDeleteConfirm) setSelectedMessage(null) }}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      <PageHeader title="Contact Messages" subtitle={`${messages.length} messages · ${unreadCount} unread`} />

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total',   value: messages.length,                                  color: '#6366f1' },
          { label: 'Unread',  value: messages.filter(m => m.status === 'unread').length, color: '#3b82f6' },
          { label: 'Read',    value: messages.filter(m => m.status === 'read').length,   color: '#6b7280' },
          { label: 'Replied', value: messages.filter(m => m.status === 'replied').length, color: '#10b981' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(['all', 'unread', 'read', 'replied'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'unread' && unreadCount > 0 && ` (${unreadCount})`}
          </button>
        ))}
      </div>

      {/* Split view */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Message list */}
        <div className="lg:col-span-2 space-y-2 max-h-[calc(100vh-380px)] overflow-y-auto pr-1">
          {filteredMessages.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400">
              <p className="text-4xl mb-3">📬</p>
              <p>No messages</p>
            </div>
          ) : filteredMessages.map((msg) => {
            const isSelected = selectedMessage === msg.id
            return (
              <button
                key={msg.id}
                type="button"
                onClick={() => { setSelectedMessage(msg.id); if (msg.status === 'unread') markAsRead(msg.id) }}
                className={`w-full text-left rounded-2xl p-4 border-2 transition-all ${
                  isSelected ? 'bg-indigo-600 border-indigo-600' : msg.status === 'unread' ? 'bg-white border-blue-300 hover:border-blue-400' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                      style={{ background: msg.status === 'unread' ? 'linear-gradient(135deg,#3b82f6,#2563eb)' : 'linear-gradient(135deg,#6b7280,#4b5563)' }}>
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-slate-900'}`}>{msg.name}</div>
                      <div className={`text-xs ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.email}</div>
                    </div>
                  </div>
                  <span className={`text-xs flex-shrink-0 ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.date}</span>
                </div>
                <div className={`font-semibold text-sm truncate ${isSelected ? 'text-white' : 'text-slate-800'}`}>{msg.subject}</div>
                <div className={`text-xs truncate mt-0.5 ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.message}</div>
              </button>
            )
          })}
        </div>

        {/* Detail pane */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{selected.subject}</h2>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                      {selected.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-slate-900">{selected.name}</div>
                      <div className="text-xs text-slate-400">{selected.email}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <StatusBadge status={selected.status} />
                  <span className="text-xs text-slate-400">{selected.date}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 mb-5 text-sm text-slate-700 leading-relaxed">
                {selected.message}
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.status === 'unread' && (
                  <button type="button" onClick={() => markAsRead(selected.id)} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-slate-500 hover:bg-slate-600 transition-colors" aria-label="Mark as read">Mark as Read</button>
                )}
                {selected.status !== 'replied' && (
                  <button type="button" onClick={() => markAsReplied(selected.id)} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 transition-colors" aria-label="Mark as replied">Mark as Replied</button>
                )}
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors" aria-label="Reply via email">Reply via Email</a>
                <button type="button" onClick={() => setShowDeleteConfirm(selected.id)} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors" aria-label="Delete message">Delete</button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              <p className="text-5xl mb-4">📬</p>
              <h3 className="font-semibold text-slate-700 mb-1">Select a message</h3>
              <p className="text-sm">Click a message from the list to view it here</p>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  )
}

export default function ContactMessagesPage() {
  return (
    <ContactProvider>
      <ContactContent />
    </ContactProvider>
  )
}
