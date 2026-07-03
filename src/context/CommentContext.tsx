'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'

export interface Comment {
  id: number
  postId: number
  postTitle: string
  name: string
  email: string
  content: string
  date: string
  status: 'pending' | 'approved' | 'rejected'
}

interface CommentContextType {
  comments: Comment[]
  addComment: (comment: Omit<Comment, 'id' | 'date' | 'status'>) => void
  approveComment: (id: number) => void
  rejectComment: (id: number) => void
  deleteComment: (id: number) => void
  getApprovedComments: (postId: number) => Comment[]
  getPendingComments: () => Comment[]
}

const CommentContext = createContext<CommentContextType | undefined>(undefined)

const initialComments: Comment[] = [
  {
    id: 1,
    postId: 1,
    postTitle: 'Getting Started with Next.js 15',
    name: 'John Doe',
    email: 'john@example.com',
    content: 'Great article! Very helpful for beginners. Thanks for sharing this knowledge.',
    date: '2025-01-16',
    status: 'approved',
  },
  {
    id: 2,
    postId: 1,
    postTitle: 'Getting Started with Next.js 15',
    name: 'Jane Smith',
    email: 'jane@example.com',
    content: 'Thanks for sharing this guide! I learned a lot from this article.',
    date: '2025-01-17',
    status: 'approved',
  },
  {
    id: 3,
    postId: 2,
    postTitle: 'Mastering TypeScript in 2025',
    name: 'Bob Wilson',
    email: 'bob@example.com',
    content: 'TypeScript is indeed essential for modern development. Great insights!',
    date: '2025-01-21',
    status: 'approved',
  },
  {
    id: 4,
    postId: 3,
    postTitle: 'The Art of UI Design',
    name: 'Alice Brown',
    email: 'alice@example.com',
    content: 'Looking forward to more design content! This was very informative.',
    date: '2025-02-02',
    status: 'pending',
  },
]

export function CommentProvider({ children }: { children: ReactNode }) {
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('blogComments')
    if (saved) {
      setComments(JSON.parse(saved))
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('blogComments', JSON.stringify(comments))
    }
  }, [comments, loaded])

  const addComment = (comment: Omit<Comment, 'id' | 'date' | 'status'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
    }
    setComments(prev => [newComment, ...prev])
  }

  const approveComment = (id: number) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c))
  }

  const rejectComment = (id: number) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c))
  }

  const deleteComment = (id: number) => {
    setComments(prev => prev.filter(c => c.id !== id))
  }

  const getApprovedComments = (postId: number) => {
    return comments.filter(c => c.postId === postId && c.status === 'approved')
  }

  const getPendingComments = () => {
    return comments.filter(c => c.status === 'pending')
  }

  return (
    <CommentContext.Provider value={{ comments, addComment, approveComment, rejectComment, deleteComment, getApprovedComments, getPendingComments }}>
      {children}
    </CommentContext.Provider>
  )
}

export function useComments() {
  const context = useContext(CommentContext)
  if (!context) {
    throw new Error('useComments must be used within a CommentProvider')
  }
  return context
}
