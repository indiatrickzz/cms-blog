'use client'

import Link from 'next/link'
import { categories, posts } from '@/data/posts'
import { useState, useEffect } from 'react'

export default function CategoriesPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-4 shadow-lg">
          📁 Browse Topics
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4" style={{ color: 'var(--text-primary)' }}>
          All <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Categories</span>
        </h1>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
          Explore content organized by topic — find what interests you most
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, index) => {
          const categoryPosts = posts.filter(p => p.category === category.name && p.status === 'published')
          const gradientMap: Record<string, string> = {
            'from-blue-500 to-cyan-500': 'from-blue-600 via-blue-500 to-cyan-400',
            'from-purple-500 to-pink-500': 'from-purple-600 via-purple-500 to-pink-400',
            'from-green-500 to-teal-500': 'from-green-600 via-green-500 to-teal-400',
            'from-orange-500 to-red-500': 'from-orange-600 via-orange-500 to-red-400',
            'from-yellow-500 to-orange-500': 'from-yellow-600 via-yellow-500 to-orange-400',
            'from-pink-500 to-rose-500': 'from-pink-600 via-pink-500 to-rose-400',
          }
          const bgGradient = gradientMap[category.color] || 'from-indigo-500 to-purple-500'

          return (
            <Link 
              key={category.slug} 
              href={`/blog?category=${category.slug}`} 
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ 
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: `${index * 100}ms` 
              }}>
              {/* Gradient Banner */}
              <div className={`h-32 bg-gradient-to-br ${category.color} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full blur-2xl" />
                  <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white rounded-full blur-2xl" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="relative h-full flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-3xl font-bold shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    {category.name.charAt(0)}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-2xl font-extrabold mb-2 transition-colors group-hover:text-transparent group-hover:bg-clip-text" 
                  style={{ color: 'var(--text-primary)' }}>
                  <span className={`group-hover:bg-gradient-to-r ${bgGradient} group-hover:bg-clip-text group-hover:text-transparent`}>
                    {category.name}
                  </span>
                </h2>
                
                <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
                  {categoryPosts.length} {categoryPosts.length === 1 ? 'article' : 'articles'} available
                </p>

                {/* Preview posts */}
                <div className="space-y-2 mb-5">
                  {categoryPosts.slice(0, 3).map(p => (
                    <div key={p.id} className="flex items-center gap-2 text-xs p-2 rounded-lg" 
                      style={{ backgroundColor: 'var(--bg-secondary)' }}>
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                      <span className="truncate" style={{ color: 'var(--text-secondary)' }}>{p.title}</span>
                    </div>
                  ))}
                  {categoryPosts.length > 3 && (
                    <p className="text-xs font-medium text-center pt-1" style={{ color: 'var(--text-tertiary)' }}>
                      +{categoryPosts.length - 3} more articles
                    </p>
                  )}
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all" style={{ color: 'var(--accent)' }}>
                    Browse Articles
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-tertiary)' }}>
                    View all
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}