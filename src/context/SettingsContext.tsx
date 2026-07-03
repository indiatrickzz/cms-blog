'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { defaultSettings, type SiteSettings } from '@/lib/settings-types'

interface SettingsContextType {
  settings: SiteSettings
  updateSettings: (newSettings: Partial<SiteSettings>) => void
  saveSettings: () => Promise<void>
  loadSettings: () => Promise<void>
  resetSettings: () => void
  isLoading: boolean
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [isLoading, setIsLoading] = useState(true)
  const [pendingUpdates, setPendingUpdates] = useState<Partial<SiteSettings>>({})

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setPendingUpdates(prev => ({ ...prev, ...newSettings }))
  }

  const saveSettings = async () => {
    try {
      // Merge pending updates with current settings
      const updatedSettings = { ...settings, ...pendingUpdates }
      
      // Save to cookies (server action)
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedSettings),
      })
      
      if (!response.ok) {
        throw new Error('Failed to save settings')
      }
      
      const savedSettings = await response.json()
      setSettings(savedSettings)
      setPendingUpdates({})
      
      // Apply theme changes immediately
      if (savedSettings.themeColor) {
        document.documentElement.style.setProperty('--accent', savedSettings.themeColor)
      }
      if (savedSettings.darkModeEnabled) {
        document.documentElement.classList.toggle('dark', savedSettings.darkModeEnabled)
      }
      if (savedSettings.fontFamily) {
        document.documentElement.style.setProperty('--font-family', savedSettings.fontFamily)
      }
      
    } catch (error) {
      console.error('Failed to save settings:', error)
      throw error
    }
  }

  const loadSettings = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/settings')
      
      if (!response.ok) {
        throw new Error('Failed to load settings')
      }
      
      const loadedSettings = await response.json()
      setSettings(loadedSettings)
      setPendingUpdates({})
      
      // Apply theme changes immediately
      if (loadedSettings.themeColor) {
        document.documentElement.style.setProperty('--accent', loadedSettings.themeColor)
      }
      if (loadedSettings.darkModeEnabled) {
        document.documentElement.classList.toggle('dark', loadedSettings.darkModeEnabled)
      }
      if (loadedSettings.fontFamily) {
        document.documentElement.style.setProperty('--font-family', loadedSettings.fontFamily)
      }
      
    } catch (error) {
      console.error('Failed to load settings:', error)
      // Fall back to default settings
      setSettings(defaultSettings)
    } finally {
      setIsLoading(false)
    }
  }

  const resetSettings = () => {
    setSettings(defaultSettings)
    setPendingUpdates({})
    // Reset theme to defaults
    document.documentElement.style.setProperty('--accent', defaultSettings.themeColor)
    document.documentElement.classList.toggle('dark', defaultSettings.darkModeEnabled)
    document.documentElement.style.setProperty('--font-family', defaultSettings.fontFamily)
  }

  // Load settings on mount
  useEffect(() => {
    loadSettings()
  }, [])

  // Auto-save after 2 seconds of inactivity
  useEffect(() => {
    if (Object.keys(pendingUpdates).length > 0) {
      const timer = setTimeout(() => {
        saveSettings()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [pendingUpdates])

  // Provide merged settings (current + pending)
  const mergedSettings = { ...settings, ...pendingUpdates }

  return (
    <SettingsContext.Provider value={{
      settings: mergedSettings,
      updateSettings,
      saveSettings,
      loadSettings,
      resetSettings,
      isLoading
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}
