'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, inputCls, textareaCls } from '@/components/admin/SettingsShell'

export default function GeneralSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try { await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  const handleFileUpload = (key: 'siteLogo' | 'siteFavicon') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => updateSettings({ [key]: ev.target?.result as string })
    reader.readAsDataURL(file)
  }

  return (
    <SettingsShell title="General" subtitle="Site identity, URL, and language" isSaving={isSaving} onSave={handleSave}>

      <Section title="Site Identity" description="Basic information shown in browsers and search results">
        <Field label="Site Title" hint="Displayed in the browser tab and search results.">
          <input type="text" value={settings.siteTitle} onChange={(e) => updateSettings({ siteTitle: e.target.value })}
            className={inputCls} placeholder="My Awesome Blog" />
        </Field>
        <Field label="Site Description" hint="Used as the default meta description for SEO. Keep it under 160 characters.">
          <textarea value={settings.siteDescription} onChange={(e) => updateSettings({ siteDescription: e.target.value })}
            className={inputCls + ' resize-none'} rows={3} placeholder="A blog about technology, design, and more." />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-slate-400">{settings.siteDescription.length}/160 characters</span>
            <span className={`text-xs font-medium ${settings.siteDescription.length > 160 ? 'text-red-500' : 'text-emerald-500'}`}>
              {settings.siteDescription.length > 160 ? 'Too long' : 'Good'}
            </span>
          </div>
        </Field>
        <Field label="Site URL" hint="Your site's base URL. Used for canonical links and sitemap generation.">
          <input type="url" value={settings.siteUrl} onChange={(e) => updateSettings({ siteUrl: e.target.value })}
            className={inputCls} placeholder="https://yourblog.com" />
        </Field>
        <Field label="Language">
          <select value={settings.language} onChange={(e) => updateSettings({ language: e.target.value })} className={inputCls}>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="zh">Chinese</option>
            <option value="ja">Japanese</option>
          </select>
        </Field>
      </Section>

      <Section title="Branding" description="Upload your site logo and favicon">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Logo */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-2">Site Logo</p>
            {settings.siteLogo && (
              <div className="relative inline-block mb-3">
                <img src={settings.siteLogo} alt="Logo" className="h-12 object-contain rounded-lg border border-slate-200 bg-slate-50 px-2" />
                <button type="button" onClick={() => updateSettings({ siteLogo: '' })}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center hover:bg-red-600">×</button>
              </div>
            )}
            <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-indigo-300 hover:text-indigo-600 cursor-pointer transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Upload Logo
              <input type="file" accept="image/*" onChange={handleFileUpload('siteLogo')} className="hidden" />
            </label>
            <p className="text-xs text-slate-400 mt-1.5">Recommended: 200×50px (PNG, SVG)</p>
          </div>

          {/* Favicon */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-2">Favicon</p>
            {settings.siteFavicon && (
              <div className="relative inline-block mb-3">
                <img src={settings.siteFavicon} alt="Favicon" className="w-10 h-10 object-contain rounded-lg border border-slate-200 bg-slate-50" />
                <button type="button" onClick={() => updateSettings({ siteFavicon: '' })}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center hover:bg-red-600">×</button>
              </div>
            )}
            <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-indigo-300 hover:text-indigo-600 cursor-pointer transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Upload Favicon
              <input type="file" accept="image/*" onChange={handleFileUpload('siteFavicon')} className="hidden" />
            </label>
            <p className="text-xs text-slate-400 mt-1.5">Recommended: 32×32px (ICO, PNG)</p>
          </div>
        </div>
      </Section>

    </SettingsShell>
  )
}
