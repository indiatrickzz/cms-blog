'use client'

import { useState } from 'react'
import { useComments } from '@/context/CommentContext'
import { CommentProvider } from '@/context/CommentContext'
import AdminShell, { DeleteModal, PageHeader, StatusBadge } from '@/components/admin/AdminShell'

function CommentsContent() {
  const { comments, approveComment, rejectComment, deleteComment } = useComments()
  
  const pendingComments = comments.filter(c => c.status === 'pending')
  const approvedComments = comments.filter(c => c.status === 'approved')
  const rejectedComments = comments.filter(c => c.status === 'rejected')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null)

  const avatarGradient = (status: string) =>
    status === 'approved' ? 'linear-gradient(135deg,#10b981,#059669)'
    : status === 'pending' ? 'linear-gradient(135deg,#f59e0b,#d97706)'
    : 'linear-gradient(135deg,#ef4444,#dc2626)'

  return (
    <AdminShell title="Comments">
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete Comment"
          description="Are you sure? This cannot be undone."
          onConfirm={() => { deleteComment(showDeleteConfirm); setShowDeleteConfirm(null) }}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      <PageHeader title="Comments" subtitle={`${comments.length} total · ${pendingComments.length} pending`} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Pending',  value: pendingComments.length,  color: '#f59e0b' },
          { label: 'Approved', value: approvedComments.length, color: '#10b981' },
          { label: 'Rejected', value: rejectedComments.length, color: '#ef4444' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pending section */}
      {pendingComments.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Pending Approval ({pendingComments.length})
          </h2>
          <div className="space-y-3">
            {pendingComments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-2xl border-l-4 border-amber-400 border border-slate-200 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}>
                      {comment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-slate-900">{comment.name}</div>
                      <div className="text-xs text-slate-400">{comment.email} · {comment.date}</div>
                      <p className="mt-2 text-sm text-slate-700">{comment.content}</p>
                      <p className="mt-1 text-xs text-slate-400">On: <span className="text-indigo-600 font-medium">{comment.postTitle}</span></p>
                    </div>
                  </div>
                  <StatusBadge status={comment.status} />
                </div>
                <div className="flex gap-2 mt-4 ml-12">
                  <button type="button" onClick={() => approveComment(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors" aria-label="Approve">Approve</button>
                  <button type="button" onClick={() => rejectComment(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 transition-colors" aria-label="Reject">Reject</button>
                  <button type="button" onClick={() => setShowDeleteConfirm(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors" aria-label="Delete">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All comments */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">All Comments</h2>
        {comments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            <p className="text-4xl mb-3">💬</p>
            <p>No comments yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: avatarGradient(comment.status) }}>
                      {comment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{comment.name}</span>
                        <span className="text-xs text-slate-400">{comment.email}</span>
                      </div>
                      <div className="text-xs text-slate-400">{comment.date}</div>
                      <p className="mt-1.5 text-sm text-slate-700">{comment.content}</p>
                      <p className="mt-1 text-xs text-slate-400">On: <span className="text-indigo-600 font-medium">{comment.postTitle}</span></p>
                    </div>
                  </div>
                  <StatusBadge status={comment.status} />
                </div>
                <div className="flex gap-2 mt-3 ml-12">
                  {comment.status === 'pending' && (
                    <>
                      <button type="button" onClick={() => approveComment(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors" aria-label="Approve">Approve</button>
                      <button type="button" onClick={() => rejectComment(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 transition-colors" aria-label="Reject">Reject</button>
                    </>
                  )}
                  <button type="button" onClick={() => setShowDeleteConfirm(comment.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors" aria-label="Delete">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  )
}

export default function CommentsPage() {
  return (
    <CommentProvider>
      <CommentsContent />
    </CommentProvider>
  )
}
