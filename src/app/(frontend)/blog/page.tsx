'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { posts, categories } from '@/data/posts'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const filteredPosts = posts.filter(post => {
    const matchesCategory = !selectedCategory || post.category.toLowerCase() === selectedCategory
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return post.status === 'published' && matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-4 shadow-lg">
          📖 Our Blog
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4" style={{ color: 'var(--text-primary)' }}>
          Explore <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Articles</span>
        </h1>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Discover stories, insights, and expertise from our writers</p>
      </div>

      {/* Search & Filter */}
      <div className="mb-10 space-y-4">
        {/* Search bar with icon */}
        <div className="relative max-w-2xl mx-auto">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-tertiary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search articles..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 outline-none transition-all focus:ring-4 text-base"
            style={{ 
              backgroundColor: 'var(--bg-primary)', 
              borderColor: searchQuery ? 'var(--accent)' : 'var(--border)', 
              color: 'var(--text-primary)',
              boxShadow: searchQuery ? '0 0 0 4px var(--accent-light)' : 'none'
            }} 
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
              type="button"
              aria-label="Clear search"
            >
              <svg className="w-4 h-4" style={{ color: 'var(--text-tertiary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={() => setSelectedCategory('')} 
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{ 
              backgroundColor: !selectedCategory ? 'var(--accent)' : 'var(--bg-secondary)', 
              color: !selectedCategory ? 'white' : 'var(--text-secondary)',
              boxShadow: !selectedCategory ? '0 4px 15px rgba(99,102,241,0.4)' : 'none'
            }}>
            All
          </button>
          {categories.map((cat) => (
            <button 
              key={cat.slug} 
              onClick={() => setSelectedCategory(cat.slug)} 
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: selectedCategory === cat.slug ? 'var(--accent)' : 'var(--bg-secondary)', 
                color: selectedCategory === cat.slug ? 'white' : 'var(--text-secondary)',
                boxShadow: selectedCategory === cat.slug ? '0 4px 15px rgba(99,102,241,0.4)' : 'none'
              }}>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="mb-8 text-sm" style={{ color: 'var(--text-tertiary)' }}>
        Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredPosts.length}</strong> {filteredPosts.length === 1 ? 'article' : 'articles'}
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post, index) => (
          <Link 
            key={post.id} 
            href={`/blog/${post.slug}`} 
            className={`group ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} transition-all duration-700`}
            style={{ transitionDelay: `${index * 100}ms` }}>
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 h-full flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 text-xs font-bold rounded-lg backdrop-blur-md" 
                    style={{ backgroundColor: 'rgba(99,102,241,0.9)', color: 'white' }}>
                    {post.category}
                  </span>
                </div>
                
                {/* Reading time */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 text-xs font-medium rounded-lg backdrop-blur-md bg-black/40 text-white flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    5 min
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Author & Date */}
                <div className="flex items-center text-xs mb-3 gap-2" style={{ color: 'var(--text-tertiary)' }}>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-bold">
                    {post.author.charAt(0)}
                  </div>
                  <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>{post.author}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-xl font-bold transition-colors line-clamp-2 mb-3 group-hover:text-indigo-500" style={{ color: 'var(--text-primary)' }}>
                  {post.title}
                </h3>
                
                <p className="text-sm line-clamp-2 mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>
                  {post.excerpt}
                </p>
                
                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-tertiary)' }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {post.views}
                  </span>
                  <span className="text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--accent)' }}>
                    Read More
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-6">🔍</div>
          <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No articles found</h3>
          <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>Try adjusting your search or filter criteria</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('') }}
            className="px-6 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)' }}
            type="button"
            aria-label="Clear all filters"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}