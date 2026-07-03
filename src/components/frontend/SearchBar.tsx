'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Fuse from 'fuse.js'

interface SearchResult {
  title: string
  slug: string
  excerpt: string
}

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [posts, setPosts] = useState<SearchResult[]>([])
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const fuseRef = useRef<Fuse<SearchResult> | null>(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/posts?limit=100')
        const data = await res.json()
        setPosts(data.posts || [])
        fuseRef.current = new Fuse(data.posts || [], {
          keys: ['title', 'excerpt'],
          threshold: 0.3,
        })
      } catch (error) {
        console.error('Failed to fetch posts for search:', error)
      }
    }
    fetchPosts()
  }, [])

  useEffect(() => {
    if (query.length > 1 && fuseRef.current) {
      const fuseResults = fuseRef.current.search(query).slice(0, 5).map((r) => r.item)
      setResults(fuseResults)
      setIsOpen(true)
    } else {
      setResults([])
      setIsOpen(false)
    }
  }, [query])

  const handleSelect = (slug: string) => {
    setQuery('')
    setIsOpen(false)
    router.push(`/blog/${slug}`)
  }

  return (
    <div className="relative">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search posts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && setIsOpen(true)}
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
           {results.map((result) => (
             <button
               key={result.slug}
               onClick={() => handleSelect(result.slug)}
               className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-0"
               type="button"
               aria-label={`View post: ${result.title}`}
             >
               <p className="font-medium text-gray-900 dark:text-white text-sm">{result.title}</p>
               <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{result.excerpt}</p>
             </button>
           ))}
        </div>
      )}
    </div>
  )
}
