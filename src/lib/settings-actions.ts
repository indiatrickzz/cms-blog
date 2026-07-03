'use server'

import { cookies } from 'next/headers'
import { defaultSettings, type SiteSettings } from './settings-types'

const COOKIE_NAME = 'blogSettings'
const MAX_AGE = 60 * 60 * 24 * 30 // 30 days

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
