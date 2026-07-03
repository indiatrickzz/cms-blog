import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      {/* Decorative gradient background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" 
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                  <span className="text-white font-bold text-base">B</span>
                </div>
                <span className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>BlogCMS</span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                A modern blog built with Next.js, featuring beautiful design inspired by modern aesthetics and comprehensive content management.
              </p>
              {/* Newsletter input */}
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none border transition-all focus:ring-2"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)', 
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)'
                  }} 
                />
                <button 
                  type="button" 
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                  aria-label="Subscribe to newsletter"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-5 text-sm uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Quick Links</h3>
              <ul className="space-y-3.5">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'Blog', href: '/blog' },
                  { name: 'About', href: '/about' },
                  { name: 'Contact', href: '/contact' },
                  { name: 'Categories', href: '/categories' },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} 
                      className="text-sm transition-all hover:translate-x-1 inline-flex items-center gap-1.5"
                      style={{ color: 'var(--text-secondary)' }}>
                      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-bold mb-5 text-sm uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Categories</h3>
              <ul className="space-y-3.5">
                {[
                  { name: 'Technology', href: '/blog?category=technology', color: '#6366f1' },
                  { name: 'Design', href: '/blog?category=design', color: '#a855f7' },
                  { name: 'Business', href: '/blog?category=business', color: '#f59e0b' },
                  { name: 'Lifestyle', href: '/blog?category=lifestyle', color: '#10b981' },
                  { name: 'Tutorial', href: '/blog?category=tutorial', color: '#ec4899' },
                ].map((cat) => (
                  <li key={cat.name}>
                    <Link href={cat.href} 
                      className="text-sm transition-all hover:translate-x-1 inline-flex items-center gap-2"
                      style={{ color: 'var(--text-secondary)' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-bold mb-5 text-sm uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Connect</h3>
              <div className="flex flex-wrap gap-3 mb-6">
                {[
                  { name: 'Twitter', icon: '𝕏', color: '#000' },
                  { name: 'GitHub', icon: 'GH', color: '#333' },
                  { name: 'LinkedIn', icon: 'IN', color: '#0a66c2' },
                  { name: 'YouTube', icon: '▶', color: '#ff0000' },
                ].map((social) => (
                  <a key={social.name} href="#" aria-label={social.name}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md"
                    style={{ backgroundColor: social.color }}>
                    {social.icon}
                  </a>
                ))}
              </div>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                Follow us on social media for the latest updates and articles.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t py-8" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--text-tertiary)' }}>
              <span>© 2025 BlogCMS. All rights reserved.</span>
              <Link href="#" className="hover:opacity-80 transition-opacity">Privacy Policy</Link>
              <Link href="#" className="hover:opacity-80 transition-opacity">Terms of Service</Link>
            </div>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-tertiary)' }}>
              <span>Built with</span>
              <span className="text-red-500">❤️</span>
              <span>using Next.js</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}