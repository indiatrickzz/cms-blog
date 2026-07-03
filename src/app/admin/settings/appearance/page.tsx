'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls } from '@/components/admin/SettingsShell'

const fontOptions = [
  { value: 'Inter, sans-serif', label: 'Inter' },
  { value: 'Roboto, sans-serif', label: 'Roboto' },
  { value: 'Open Sans, sans-serif', label: 'Open Sans' },
  { value: 'Lato, sans-serif', label: 'Lato' },
  { value: 'Poppins, sans-serif', label: 'Poppins' },
  { value: 'Montserrat, sans-serif', label: 'Montserrat' },
  { value: 'Playfair Display, serif', label: 'Playfair Display' },
  { value: 'Georgia, serif', label: 'Georgia' },
]

const colorPresets = [
  { name: 'Indigo', primary: '#6366f1', secondary: '#a855f7' },
  { name: 'Blue', primary: '#3b82f6', secondary: '#1d4ed8' },
  { name: 'Green', primary: '#10b981', secondary: '#059669' },
  { name: 'Purple', primary: '#8b5cf6', secondary: '#7c3aed' },
  { name: 'Pink', primary: '#ec4899', secondary: '#db2777' },
  { name: 'Orange', primary: '#f97316', secondary: '#ea580c' },
  { name: 'Red', primary: '#ef4444', secondary: '#dc2626' },
]

export default function AppearanceSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)
  const [customColor, setCustomColor] = useState(settings.themeColor)

  const handleSave = async () => {
    setIsSaving(true)
    try { updateSettings({ themeColor: customColor }); await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  const applyColor = (hex: string) => {
    setCustomColor(hex)
    updateSettings({ themeColor: hex })
    document.documentElement.style.setProperty('--accent', hex)
  }

  return (
    <SettingsShell title="Appearance" subtitle="Colors, fonts, dark mode, and custom CSS" isSaving={isSaving} onSave={handleSave}>

      <Section title="Theme Color" description="Primary accent color used for buttons, links, and highlights">
        <div className="flex items-center gap-4">
          <input type="color" value={customColor} onChange={(e) => applyColor(e.target.value)}
            className="w-12 h-12 rounded-xl border border-slate-200 cursor-pointer p-0.5 bg-white" />
          <input type="text" value={customColor} onChange={(e) => { setCustomColor(e.target.value); if (/^#[0-9A-F]{6}$/i.test(e.target.value)) applyColor(e.target.value) }}
            className={inputCls + ' flex-1'} placeholder="#6366f1" />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Presets</p>
          <div className="flex flex-wrap gap-2">
            {colorPresets.map((p) => (
              <button key={p.name} type="button" onClick={() => applyColor(p.primary)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 ${customColor === p.primary ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`}
                style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})` }}>
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Dark Mode" description="Control theme switching for your visitors">
        <Toggle checked={settings.darkModeEnabled} onChange={(v) => updateSettings({ darkModeEnabled: v })}
          label="Enable Dark Mode" description="Allow users to toggle between light and dark themes." />
        <Field label="Default Theme">
          <select value={settings.darkModeEnabled ? 'dark' : 'light'} onChange={(e) => updateSettings({ darkModeEnabled: e.target.value === 'dark' })} className={inputCls}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Preference</option>
          </select>
        </Field>
      </Section>

      <Section title="Typography" description="Font family applied across your entire site">
        <Field label="Font Family" hint="Make sure the font is loaded in your HTML head.">
          <select value={settings.fontFamily} onChange={(e) => updateSettings({ fontFamily: e.target.value })}
            className={inputCls} style={{ fontFamily: settings.fontFamily }}>
            {fontOptions.map((f) => (
              <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</option>
            ))}
          </select>
        </Field>
        {/* Live preview */}
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4" style={{ fontFamily: settings.fontFamily }}>
          <p className="text-xs text-slate-400 mb-2 font-sans">Preview</p>
          <p className="text-2xl font-bold text-slate-900">The quick brown fox</p>
          <p className="text-base text-slate-600 mt-1">jumps over the lazy dog. 1234567890</p>
          <p className="text-sm text-slate-400 mt-1">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
        </div>
      </Section>

      <Section title="Custom CSS" description="Override default styles with your own CSS">
        <Field label="Additional CSS" hint="Applied to all pages. Use with caution.">
          <textarea value={settings.customCss} onChange={(e) => updateSettings({ customCss: e.target.value })}
            className={inputCls + ' font-mono text-xs resize-none'} rows={8}
            placeholder="/* Add your custom CSS here */&#10;.my-class { color: red; }" />
        </Field>
      </Section>

    </SettingsShell>
  )
}
