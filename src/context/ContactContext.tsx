'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'

export interface ContactMessage {
  id: number
  name: string
  email: string
  subject: string
  message: string
  date: string
  status: 'unread' | 'read' | 'replied'
}

interface ContactContextType {
  messages: ContactMessage[]
  addMessage: (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => void
  markAsRead: (id: number) => void
  markAsReplied: (id: number) => void
  deleteMessage: (id: number) => void
  unreadCount: number
}

const ContactContext = createContext<ContactContextType | undefined>(undefined)

const initialMessages: ContactMessage[] = [
  {
    id: 1,
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    subject: 'Collaboration Opportunity',
    message: 'Hi, I loved your blog content. Would you be interested in collaborating on a tech article together?',
    date: '2025-06-28',
    status: 'read',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya@example.com',
    subject: 'Guest Post Request',
    message: 'Hello, I would like to write a guest post on your blog about React best practices. Please let me know if you accept guest contributions.',
    date: '2025-06-29',
    status: 'unread',
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit@example.com',
    subject: 'Bug Report',
    message: 'I noticed a small issue on the blog page - the images are not loading properly on mobile devices. Thought you should know!',
    date: '2025-06-30',
    status: 'unread',
  },
]

export function ContactProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('contactMessages')
    if (saved) {
      setMessages(JSON.parse(saved))
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('contactMessages', JSON.stringify(messages))
    }
  }, [messages, loaded])

  const addMessage = (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => {
    const newMessage: ContactMessage = {
      ...msg,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'unread',
    }
    setMessages(prev => [newMessage, ...prev])
  }

  const markAsRead = (id: number) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, status: 'read' } : m))
  }

  const markAsReplied = (id: number) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, status: 'replied' } : m))
  }

  const deleteMessage = (id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id))
  }

  const unreadCount = messages.filter(m => m.status === 'unread').length

  return (
    <ContactContext.Provider value={{ messages, addMessage, markAsRead, markAsReplied, deleteMessage, unreadCount }}>
      {children}
    </ContactContext.Provider>
  )
}

export function useContact() {
  const context = useContext(ContactContext)
  if (!context) {
    throw new Error('useContact must be used within a ContactProvider')
  }
  return context
}
