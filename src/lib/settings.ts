import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// In a real app, you would use a database like Payload CMS, MongoDB, or PostgreSQL
// For now, we'll use cookies for demo purposes

const COOKIE_NAME = 'blogSettings'
const MAX_AGE = 60 * 60 * 24 * 30 // 30 days

interface SiteSettings {
  siteTitle: string
  siteDescription: string
  siteLogo: string
  siteFavicon: string
  siteUrl: string
  language: string
  themeColor: string
  darkModeEnabled: boolean
  fontFamily: string
  customCss: string
  metaTitle: string
  metaDescription: string
  googleAnalyticsId: string
  sitemapEnabled: boolean
  robotsTxt: string
  smtpHost: string
  smtpPort: number
  smtpUser: string
  smtpPass: string
  adminEmail: string
  contactFormEmail: string
  commentNotifications: boolean
  postsPerPage: number
  defaultCategory: string
  defaultAuthor: string
  featuredPostsEnabled: boolean
  relatedPostsEnabled: boolean
  readingTimeEnabled: boolean
  commentsEnabled: boolean
  commentModeration: boolean
  disqusShortname: string
  nestedCommentsEnabled: boolean
  socialLinks: {
    facebook: string
    twitter: string
    instagram: string
    linkedin: string
    youtube: string
  }
  socialSharingEnabled: boolean
  twitterCardEnabled: boolean
  facebookAppId: string
  maxLoginAttempts: number
  twoFactorEnabled: boolean
  passwordMinLength: number
  sessionTimeout: number
  privacyPolicyUrl: string
  termsUrl: string
  cookieConsentEnabled: boolean
  cookieConsentText: string
}

const defaultSettings: SiteSettings = {
  siteTitle: 'My Blog',
  siteDescription: 'A blog about technology, design, and more.',
  siteLogo: '/logo.png',
  siteFavicon: '/favicon.ico',
  siteUrl: 'http://localhost:3000',
  language: 'en',
  themeColor: '#6366f1',
  darkModeEnabled: true,
  fontFamily: 'Inter, sans-serif',
  customCss: '',
  metaTitle: '{title} | {siteTitle}',
  metaDescription: 'Read the latest articles on technology, design, and more.',
  googleAnalyticsId: '',
  sitemapEnabled: true,
  robotsTxt: 'User-agent: *\nAllow: /',
  smtpHost: '',
  smtpPort: 587,
  smtpUser: '',
  smtpPass: '',
  adminEmail: 'admin@blog.com',
  contactFormEmail: 'admin@blog.com',
  commentNotifications: true,
  postsPerPage: 10,
  defaultCategory: 'uncategorized',
  defaultAuthor: 'Admin',
  featuredPostsEnabled: true,
  relatedPostsEnabled: true,
  readingTimeEnabled: true,
  commentsEnabled: true,
  commentModeration: true,
  disqusShortname: '',
  nestedCommentsEnabled: true,
  socialLinks: {
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
    youtube: ''
  },
  socialSharingEnabled: true,
  twitterCardEnabled: true,
  facebookAppId: '',
  maxLoginAttempts: 5,
  twoFactorEnabled: false,
  passwordMinLength: 8,
  sessionTimeout: 30,
  privacyPolicyUrl: '/privacy-policy',
  termsUrl: '/terms',
  cookieConsentEnabled: true,
  cookieConsentText: 'We use cookies to enhance your experience.'
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    const cookieStore = await cookies()
    const settingsCookie = cookieStore.get(COOKIE_NAME)
    
    if (settingsCookie) {
      const savedSettings = JSON.parse(settingsCookie.value)
      return { ...defaultSettings, ...savedSettings }
    }
    
    return defaultSettings
  } catch (error) {
    console.error('Error loading settings:', error)
    return defaultSettings
  }
}

export async function saveSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  try {
    const cookieStore = await cookies()
    const currentSettings = await getSettings()
    const updatedSettings = { ...currentSettings, ...settings }
    
    cookieStore.set(COOKIE_NAME, JSON.stringify(updatedSettings), {
      maxAge: MAX_AGE,
      path: '/',
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production'
    })
    
    return updatedSettings
  } catch (error) {
    console.error('Error saving settings:', error)
    throw new Error('Failed to save settings')
  }
}

export async function resetSettings(): Promise<SiteSettings> {
  try {
    const cookieStore = await cookies()
    cookieStore.delete(COOKIE_NAME)
    return defaultSettings
  } catch (error) {
    console.error('Error resetting settings:', error)
    throw new Error('Failed to reset settings')
  }
}

export { defaultSettings, type SiteSettings }
