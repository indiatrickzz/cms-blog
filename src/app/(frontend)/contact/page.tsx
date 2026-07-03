'use client'

import { useState, useEffect } from 'react'
import { useContact } from '@/context/ContactContext'

export default function ContactPage() {
  const { addMessage } = useContact()
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<{ name?: string; email?: string; subject?: string; message?: string }>({})
  const [mounted, setMounted] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  useEffect(() => { setMounted(true) }, [])

  // Rate limiting: prevent spam submissions
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(c => c - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [cooldown])

  const validateForm = () => {
    const newErrors: { name?: string; email?: string; subject?: string; message?: string } = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    // Rate limiting check
    if (cooldown > 0) {
      return
    }
    
    setStatus('loading')
    setCooldown(30) // 30 second cooldown between submissions
    setTimeout(() => {
      addMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      })
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    }, 1000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-4 shadow-lg">
          💬 Get in Touch
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4" style={{ color: 'var(--text-primary)' }}>
          Let's <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Connect</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Have a question, idea, or just want to say hello? We'd love to hear from you!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Left: Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          {[
            { icon: '📧', label: 'Email', value: 'hello@blogcms.com', desc: 'We respond within 24 hours' },
            { icon: '📍', label: 'Location', value: 'San Francisco, CA', desc: 'Based in the Bay Area' },
            { icon: '📱', label: 'Phone', value: '+1 (555) 123-4567', desc: 'Mon-Fri, 9AM-5PM PST' },
          ].map((item, i) => (
            <div 
              key={item.label}
              className={`group rounded-2xl shadow-lg p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
              style={{ backgroundColor: 'var(--bg-primary)', transitionDelay: `${i * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{item.label}</h3>
                  <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>{item.value}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className={`rounded-2xl shadow-lg p-6 transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} 
            style={{ backgroundColor: 'var(--bg-primary)' }}>
            <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Follow Us</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Twitter/X', icon: '𝕏', color: '#000' },
                { name: 'GitHub', icon: 'GH', color: '#333' },
                { name: 'LinkedIn', icon: 'IN', color: '#0a66c2' },
                { name: 'Instagram', icon: 'IG', color: '#e4405f' },
              ].map((social) => (
                <a key={social.name} href="#" aria-label={social.name}
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-lg"
                  style={{ backgroundColor: social.color }}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="rounded-2xl shadow-xl p-8" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <h2 className="text-2xl font-extrabold mb-2" style={{ color: 'var(--text-primary)' }}>Send a Message</h2>
            <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>Fill out the form below and we'll get back to you shortly.</p>

            {/* Success message */}
            {status === 'success' && (
              <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/20 animate-in">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-700">Message sent successfully!</h4>
                    <p className="text-sm text-emerald-600">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border-2 outline-none transition-all focus:ring-4 text-base" 
                      style={{ 
                        backgroundColor: 'var(--bg-secondary)', 
                        borderColor: errors.name ? '#ef4444' : 'var(--border)', 
                        color: 'var(--text-primary)',
                        boxShadow: errors.name ? '0 0 0 4px rgba(239,68,68,0.1)' : 'none'
                      }} 
                      placeholder="Your full name" />
                  </div>
                  {errors.name && <p className="mt-1.5 text-sm flex items-center gap-1" style={{ color: '#ef4444' }}><span>⚠️</span> {errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border-2 outline-none transition-all focus:ring-4 text-base" 
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      borderColor: errors.email ? '#ef4444' : 'var(--border)', 
                      color: 'var(--text-primary)',
                      boxShadow: errors.email ? '0 0 0 4px rgba(239,68,68,0.1)' : 'none'
                    }} 
                    placeholder="your@email.com" />
                  {errors.email && <p className="mt-1.5 text-sm flex items-center gap-1" style={{ color: '#ef4444' }}><span>⚠️</span> {errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Subject <span className="text-red-500">*</span>
                </label>
                <input type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3.5 rounded-xl border-2 outline-none transition-all focus:ring-4 text-base" 
                  style={{ 
                    backgroundColor: 'var(--bg-secondary)', 
                    borderColor: errors.subject ? '#ef4444' : 'var(--border)', 
                    color: 'var(--text-primary)',
                    boxShadow: errors.subject ? '0 0 0 4px rgba(239,68,68,0.1)' : 'none'
                  }} 
                  placeholder="What's this about?" />
                {errors.subject && <p className="mt-1.5 text-sm flex items-center gap-1" style={{ color: '#ef4444' }}><span>⚠️</span> {errors.subject}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={6}
                  className="w-full px-4 py-3.5 rounded-xl border-2 outline-none transition-all focus:ring-4 text-base resize-none" 
                  style={{ 
                    backgroundColor: 'var(--bg-secondary)', 
                    borderColor: errors.message ? '#ef4444' : 'var(--border)', 
                    color: 'var(--text-primary)',
                    boxShadow: errors.message ? '0 0 0 4px rgba(239,68,68,0.1)' : 'none'
                  }} 
                  placeholder="Tell us what's on your mind..." />
                {errors.message && <p className="mt-1.5 text-sm flex items-center gap-1" style={{ color: '#ef4444' }}><span>⚠️</span> {errors.message}</p>}
              </div>

              <button type="submit" disabled={status === 'loading'}
                className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 hover:shadow-xl hover:-translate-y-0.5" 
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                aria-label={status === 'loading' ? 'Sending message' : 'Send message'}>
                {status === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Sent Successfully!
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}