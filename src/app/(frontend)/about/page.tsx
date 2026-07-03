'use client'

import { useState, useEffect } from 'react'

export default function AboutPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const skills = [
    { name: 'JavaScript', level: 95, color: '#f7df1e' },
    { name: 'TypeScript', level: 90, color: '#3178c6' },
    { name: 'React', level: 92, color: '#61dafb' },
    { name: 'Next.js', level: 88, color: '#000000' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'Python', level: 78, color: '#3776ab' },
    { name: 'Docker', level: 72, color: '#2496ed' },
    { name: 'AWS', level: 70, color: '#ff9900' },
  ]

  const timeline = [
    { year: '2025', title: 'Senior Developer', subtitle: 'Lead Developer at Tech Corp', description: 'Leading full-stack development with modern technologies.' },
    { year: '2023', title: 'Full Stack Developer', subtitle: 'Developer at WebAgency', description: 'Built scalable web applications using React & Node.js.' },
    { year: '2021', title: 'Frontend Developer', subtitle: 'Junior at StartupXYZ', description: 'Specialized in React-based frontend development.' },
    { year: '2019', title: 'Started Coding', subtitle: 'Computer Science Degree', description: 'Began journey in software engineering.' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-semibold mb-4 shadow-lg">
          👋 About Me
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6" style={{ color: 'var(--text-primary)' }}>
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Blog Author
          </span>
        </h1>
        <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          A passionate full-stack developer with over 5 years of experience building modern web applications. 
          I love sharing knowledge about technology, design patterns, and best practices.
        </p>
      </div>

      {/* Stats */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {[
          { value: '5+', label: 'Years Experience', icon: '💼', color: '#6366f1' },
          { value: '50+', label: 'Projects Completed', icon: '🚀', color: '#10b981' },
          { value: '100+', label: 'Articles Written', icon: '📝', color: '#f59e0b' },
          { value: '10K+', label: 'Happy Readers', icon: '❤️', color: '#ec4899' },
        ].map((stat, i) => (
          <div key={stat.label} 
            className="group rounded-2xl shadow-lg p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            style={{ backgroundColor: 'var(--bg-primary)', transitionDelay: `${i * 100}ms` }}>
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
            <div className="text-4xl font-extrabold mb-2" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Skills */}
        <div>
          <h2 className="text-3xl font-extrabold mb-8" style={{ color: 'var(--text-primary)' }}>
            Skills & <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                  <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{skill.level}%</span>
                </div>
                <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}
                    style={{ 
                      width: mounted ? `${skill.level}%` : '0%',
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                      transitionDelay: '0.3s'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Timeline */}
        <div>
          <h2 className="text-3xl font-extrabold mb-8" style={{ color: 'var(--text-primary)' }}>
            Experience <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5" style={{ backgroundColor: 'var(--border)' }} />
            
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div 
                  key={item.year}
                  className={`relative pl-12 transition-all duration-700 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                  style={{ transitionDelay: `${i * 200}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full border-2 shadow-lg" 
                    style={{ 
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: ['#6366f1', '#a855f7', '#ec4899', '#f59e0b'][i]
                    }} 
                  />
                  
                  {/* Year badge */}
                  <span className="inline-block px-3 py-1 text-xs font-bold rounded-full mb-2 text-white"
                    style={{ backgroundColor: ['#6366f1', '#a855f7', '#ec4899', '#f59e0b'][i] }}>
                    {item.year}
                  </span>
                  
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                  <p className="text-sm font-medium mb-2" style={{ color: 'var(--accent)' }}>{item.subtitle}</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}