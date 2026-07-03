'use client'

import Link from 'next/link'
import { posts, categories } from '@/data/posts'
import { useState, useEffect } from 'react'

export default function HomePage() {
  const featuredPosts = posts.filter(p => p.status === 'published').slice(0, 3)
  const latestPosts = posts.filter(p => p.status === 'published').slice(6, 12)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div>
      {/* Hero Section - Premium Animated Gradient */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center" 
        style={{ 
          background: 'var(--gradient-hero)',
          backgroundSize: '400% 400%',
          animation: 'gradient 15s ease infinite'
        }}>
        {/* Animated background patterns */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000" />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <div className={`text-center text-white transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center px-5 py-2.5 bg-white/20 rounded-full text-sm mb-8 backdrop-blur-xl border border-white/30 shadow-lg hover:scale-105 transition-transform">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full mr-2.5 animate-pulse shadow-lg shadow-green-400/50" />
              <span className="font-medium">Welcome to BlogCMS</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold mb-8 leading-tight tracking-tight">
              <span className="block mb-2">Discover Ideas That</span>
              <span className="block bg-gradient-to-r from-amber-200 via-orange-300 to-rose-400 bg-clip-text text-transparent animate-pulse">
                Inspire & Educate
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Explore insightful articles about technology, design, business, and more from industry experts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/blog" className="group relative bg-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-3xl hover:scale-105 overflow-hidden" 
                style={{ color: '#6366f1' }}>
                <span className="relative z-10">Explore Articles</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              
              <Link href="/categories" className="group relative border-2 border-white/50 backdrop-blur-xl bg-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 hover:border-white transition-all shadow-lg hover:shadow-2xl hover:scale-105">
                Browse Categories
                <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

            {/* Floating elements */}
            <div className="mt-16 flex justify-center gap-8 text-sm font-medium">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-xl px-5 py-3 rounded-full border border-white/30">
                <span className="text-2xl">✓</span>
                <span>Expert Writers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-xl px-5 py-3 rounded-full border border-white/30">
                <span className="text-2xl">✓</span>
                <span>Daily Updates</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-xl px-5 py-3 rounded-full border border-white/30">
                <span className="text-2xl">✓</span>
                <span>Free Access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Stats - Enhanced with cards */}
      <section className="py-20 -mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '24+', label: 'Articles', icon: '📝', gradient: 'from-blue-500 to-cyan-500' },
              { value: '6', label: 'Categories', icon: '📁', gradient: 'from-purple-500 to-pink-500' },
              { value: '2', label: 'Authors', icon: '✍️', gradient: 'from-orange-500 to-red-500' },
              { value: '5K+', label: 'Readers', icon: '👥', gradient: 'from-green-500 to-teal-500' },
            ].map((stat, index) => (
              <div key={stat.label} 
                className={`group bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                  border: '1px solid rgba(0,0,0,0.05)'
                }}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  {stat.icon}
                </div>
                <div className={`text-4xl font-extrabold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts - Glassmorphism Design */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm font-semibold mb-4 shadow-lg">
              ⭐ Featured
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Trending Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and impactful content
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <Link key={post.id} href={`/blog/${post.slug}`} 
                className={`group ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ 
                  transition: 'all 0.6s ease-out',
                  transitionDelay: `${index * 150}ms`
                }}>
                <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100">
                  {/* Image with overlay */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    {/* Category badge with glassmorphism */}
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 text-white text-xs font-bold rounded-full backdrop-blur-md bg-white/20 border border-white/30 shadow-lg">
                        {post.category}
                      </span>
                    </div>
                    
                    {/* Views badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1.5 text-white text-xs font-semibold rounded-full backdrop-blur-md bg-black/30 border border-white/20 flex items-center gap-1">
                        👁️ {post.views}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center text-xs text-gray-500 mb-3 gap-2">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <span className="font-medium">{post.author}</span>
                      </div>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    
                    {/* Read more button */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm font-semibold text-purple-600 group-hover:text-purple-700 flex items-center gap-1">
                        Read More
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                      <span className="text-xs text-gray-400">5 min read</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Modern Card Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Explore Topics
            </h2>
            <p className="text-xl text-gray-600">Find content that matches your interests</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, index) => (
              <Link 
                key={cat.slug} 
                href={`/blog?category=${cat.slug}`} 
                className={`group relative overflow-hidden p-6 rounded-2xl text-center transition-all duration-500 hover:scale-105 hover:shadow-2xl ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ 
                  transitionDelay: `${index * 100}ms`
                }}>
                {/* Gradient background */}
                <div className={`absolute inset-0 ${cat.color} opacity-10 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 group-hover:to-black/20 transition-all duration-500" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 ${cat.color} rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}>
                    {cat.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-gray-800 group-hover:text-white transition-colors duration-500">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-500 group-hover:text-white/80 mt-1 transition-colors duration-500">
                    {posts.filter(p => p.category === cat.name).length} articles
                  </p>
                </div>
                
                {/* Border glow effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-all duration-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts - Masonry Style */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">Latest Articles</h2>
              <p className="text-xl text-gray-600 mt-2">Fresh content from our writers</p>
            </div>
            <Link href="/blog" className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl transition-all">
              View All 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <Link 
                key={post.id} 
                href={`/blog/${post.slug}`} 
                className={`group ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} transition-all duration-700`}
                style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-xs font-bold text-indigo-600 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
                    
                    <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {post.views}
                      </span>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{post.author}</span>
                      <span className="text-sm font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform">
                        Read →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter - Premium Design */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            Newsletter
          </div>
          
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Stay in the Loop
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join thousands of readers and get the latest articles, insights, and exclusive content delivered straight to your inbox every week.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto mb-6">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-white/20 text-gray-900 placeholder-gray-500 outline-none focus:ring-4 focus:ring-white/30 transition-all font-medium" 
            />
            <button type="button" className="group px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2" aria-label="Subscribe to newsletter">
              Subscribe
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>
          
          <p className="text-white/70 text-sm">
            No spam, unsubscribe anytime. We respect your privacy. 🔒
          </p>
        </div>
      </section>
    </div>
  )
}