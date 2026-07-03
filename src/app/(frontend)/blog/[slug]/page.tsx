'use client'

import Link from 'next/link'
import { posts } from '@/data/posts'
import { notFound, useParams } from 'next/navigation'
import ShareButtons from '@/components/ShareButtons'
import CommentSection from '@/components/CommentSection'
import { useState, useEffect, useMemo } from 'react'
import DOMPurify from 'dompurify'

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const post = posts.find(p => p.slug === slug)
  const [readingProgress, setReadingProgress] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setReadingProgress(Math.min(progress, 100))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!post) notFound()

  // Sanitize post content to prevent XSS attacks
  const sanitizedContent = useMemo(() => {
    if (typeof window !== 'undefined') {
      return DOMPurify.sanitize(post.content, {
        ALLOWED_TAGS: ['p', 'br', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'pre', 'code', 'blockquote', 'img', 'span', 'div', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td'],
        ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'class', 'style'],
      })
    }
    return post.content
  }, [post.content])

  const relatedPosts = posts
    .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3)

  return (
    <>
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-1">
        <div 
          className="h-full transition-all duration-150 ease-out"
          style={{ 
            width: `${readingProgress}%`,
            background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)'
          }}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-3 text-sm" style={{ color: 'var(--text-tertiary)' }}>
            <li>
              <Link href="/" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--accent)' }}>
                <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/blog" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--accent)' }}>Blog</Link>
            </li>
            <li>/</li>
            <li className="font-medium truncate max-w-[200px]" style={{ color: 'var(--text-primary)' }}>{post.title}</li>
          </ol>
        </nav>

        {/* Header */}
        <header className={`mb-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-5">
            <span className="inline-flex items-center px-4 py-1.5 text-sm font-bold rounded-full text-white" 
              style={{ backgroundColor: 'var(--accent)' }}>
              {post.category}
            </span>
            <span className="px-3 py-1.5 text-xs font-medium rounded-full" 
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              📖 5 min read
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight" style={{ color: 'var(--text-primary)' }}>
            {post.title}
          </h1>

          <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-6 pb-8 border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4 text-lg shadow-lg" 
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>{post.author}</div>
                <div className="text-sm flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
                  <span>Published on {post.date}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-tertiary)' }}>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {post.views} views
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                12 comments
              </span>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className={`relative h-[450px] rounded-2xl overflow-hidden mb-12 shadow-2xl transition-all duration-700 delay-200 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Safe HTML rendering with XSS protection */}
            <div 
              className="prose prose-lg max-w-none leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
              dangerouslySetInnerHTML={{ __html: sanitizedContent }}
            />

            {/* Tags */}
            <div className="mt-10 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-4 py-2 text-sm font-medium rounded-xl transition-all hover:scale-105" 
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-8 p-6 rounded-2xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>Share this article</span>
                </div>
                <ShareButtons title={post.title} />
              </div>
            </div>

            {/* Comments */}
            <div className="mt-10">
              <CommentSection postId={post.id} postTitle={post.title} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-24 space-y-8">
              <div className="rounded-2xl shadow-lg p-8 text-center transition-all hover:shadow-xl" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-5 shadow-xl" 
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                  {post.author.charAt(0)}
                </div>
                <h4 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{post.author}</h4>
                <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>Content Writer & Editor</p>
                <div className="flex justify-center gap-2">
                  <span className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:scale-110" 
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>T</span>
                  <span className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:scale-110" 
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>G</span>
                  <span className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:scale-110" 
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>L</span>
                </div>
              </div>

              <div className="rounded-2xl shadow-lg p-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  Table of Contents
                </h4>
                <ul className="space-y-3 text-sm">
                  <li><span className="cursor-pointer hover:opacity-80 transition-opacity font-medium" style={{ color: 'var(--accent)' }}>• Introduction</span></li>
                  <li><span className="cursor-pointer hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>• Key Highlights</span></li>
                  <li><span className="cursor-pointer hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>• Analysis</span></li>
                  <li><span className="cursor-pointer hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>• Conclusion</span></li>
                </ul>
              </div>

              {relatedPosts.length > 0 && (
                <div className="rounded-2xl shadow-lg p-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
                  <h4 className="font-bold mb-5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                    Related Articles
                  </h4>
                  <div className="space-y-5">
                    {relatedPosts.map((related) => (
                      <Link key={related.id} href={`/blog/${related.slug}`} className="flex gap-4 group">
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
                          <img src={related.image} alt={related.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-bold transition-colors line-clamp-2 group-hover:text-indigo-500" style={{ color: 'var(--text-primary)' }}>
                            {related.title}
                          </h5>
                          <span className="text-xs mt-1 inline-block" style={{ color: 'var(--text-tertiary)' }}>{related.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  )
}