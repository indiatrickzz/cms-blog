'use client'

import { useState } from 'react'
import { useComments } from '@/context/CommentContext'

interface CommentSectionProps {
  postId: number
  postTitle: string
}

export default function CommentSection({ postId, postTitle }: CommentSectionProps) {
  const { addComment, getApprovedComments } = useComments()
  const approvedComments = getApprovedComments(postId)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    content: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; content?: string }>({})

  const validateForm = () => {
    const newErrors: { name?: string; email?: string; content?: string } = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'Comment is required'
    } else if (formData.content.trim().length < 10) {
      newErrors.content = 'Comment must be at least 10 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setSubmitting(true)
    
    setTimeout(() => {
      addComment({
        postId,
        postTitle,
        name: formData.name,
        email: formData.email,
        content: formData.content,
      })
      
      setFormData({ name: '', email: '', content: '' })
      setSubmitting(false)
      setSubmitted(true)
      
      setTimeout(() => setSubmitted(false), 5000)
    }, 1000)
  }

  return (
    <div className="mt-12 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
      <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
        Comments ({approvedComments.length})
      </h3>

      {/* Comment Form */}
      <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Leave a Comment</h4>
        
        {submitted && (
          <div className="mb-4 p-4 rounded-lg" style={{ backgroundColor: '#dbeafe', color: '#1e40af' }}>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <span className="font-medium">Comment submitted for review!</span>
                <p className="text-sm mt-1">Your comment will appear after admin approval.</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border outline-none focus:ring-2"
                style={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  borderColor: errors.name ? '#ef4444' : 'var(--border)', 
                  color: 'var(--text-primary)' 
                }}
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border outline-none focus:ring-2"
                style={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  borderColor: errors.email ? '#ef4444' : 'var(--border)', 
                  color: 'var(--text-primary)' 
                }}
                placeholder="your@email.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              Comment <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border outline-none focus:ring-2"
              style={{ 
                backgroundColor: 'var(--bg-primary)', 
                borderColor: errors.content ? '#ef4444' : 'var(--border)', 
                color: 'var(--text-primary)' 
              }}
              rows={4}
              placeholder="Write your comment..."
            />
            {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Your email will not be published. Comments are moderated.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-label={submitting ? 'Posting comment' : 'Post comment'}
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Posting...
                </>
              ) : (
                'Post Comment'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Approved Comments List */}
      <div className="space-y-6">
        {approvedComments.length === 0 ? (
          <div className="text-center py-8">
            <p style={{ color: 'var(--text-tertiary)' }}>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          approvedComments.map((comment) => (
            <div key={comment.id} className="rounded-xl p-6" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  {comment.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{comment.name}</span>
                    <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>{comment.date}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>{comment.content}</p>
                   <div className="mt-3 flex space-x-4">
                     <button type="button" className="text-sm font-medium hover:opacity-80 flex items-center" style={{ color: 'var(--text-tertiary)' }} aria-label="Like comment">
                       <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                       </svg>
                       Like
                     </button>
                     <button type="button" className="text-sm font-medium hover:opacity-80 flex items-center" style={{ color: 'var(--text-tertiary)' }} aria-label="Reply to comment">
                       <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                       </svg>
                       Reply
                     </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
