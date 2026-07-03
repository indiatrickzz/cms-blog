'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls } from '@/components/admin/SettingsShell'

const socialPlatforms = [
  { id: 'facebook',  name: 'Facebook',   icon: '📘', placeholder: 'https://facebook.com/yourpage' },
  { id: 'twitter',   name: 'Twitter/X',  icon: '🐦', placeholder: 'https://twitter.com/yourhandle' },
  { id: 'instagram', name: 'Instagram',  icon: '📷', placeholder: 'https://instagram.com/yourprofile' },
  { id: 'linkedin',  name: 'LinkedIn',   icon: '💼', placeholder: 'https://linkedin.com/in/yourprofile' },
  { id: 'youtube',   name: 'YouTube',    icon: '📺', placeholder: 'https://youtube.com/yourchannel' },
]

export default function SocialSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try { await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  const handleSocialLinkChange = (platform: string, value: string) => {
    updateSettings({
      socialLinks: {
        ...settings.socialLinks,
        [platform]: value
      }
    })
  }

  return (
    <SettingsShell title="Social Media" subtitle="Profile links, sharing buttons, and Twitter cards" isSaving={isSaving} onSave={handleSave}>

      <Section title="Social Media Links" description="Add links to your profiles — shown in header, footer, and author bios">
        <div className="space-y-4">
          {socialPlatforms.map((p) => (
            <Field key={p.id} label={`${p.icon} ${p.name}`}>
              <input type="url" value={settings.socialLinks[p.id as keyof typeof settings.socialLinks]}
                onChange={(e) => handleSocialLinkChange(p.id, e.target.value)}
                className={inputCls} placeholder={p.placeholder} />
            </Field>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {socialPlatforms.map((p) => {
            const url = settings.socialLinks[p.id as keyof typeof settings.socialLinks]
            if (!url) return null
            return (
              <a key={p.id} href={url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm hover:bg-slate-200 transition-colors">
                {p.icon} {p.name}
              </a>
            )
          })}
        </div>
      </Section>

      <Section title="Social Sharing" description="Share buttons shown on blog posts">
        <Toggle checked={settings.socialSharingEnabled} onChange={(v) => updateSettings({ socialSharingEnabled: v })}
          label="Enable Sharing Buttons" description="Show social sharing buttons on your posts." />
        {settings.socialSharingEnabled && (
          <>
            <Toggle checked={settings.shareOnFacebook} onChange={(v) => updateSettings({ shareOnFacebook: v })} label="Facebook" />
            <Toggle checked={settings.shareOnTwitter} onChange={(v) => updateSettings({ shareOnTwitter: v })} label="Twitter/X" />
            <Toggle checked={settings.shareOnLinkedin} onChange={(v) => updateSettings({ shareOnLinkedin: v })} label="LinkedIn" />
            <Toggle checked={settings.shareOnWhatsapp} onChange={(v) => updateSettings({ shareOnWhatsapp: v })} label="WhatsApp" />
            <Toggle checked={settings.shareOnEmail} onChange={(v) => updateSettings({ shareOnEmail: v })} label="Email" />
            <Toggle checked={settings.openInNewTab} onChange={(v) => updateSettings({ openInNewTab: v })}
              label="Open in New Tab" description="Sharing links open in a new browser tab." />
          </>
        )}
      </Section>

      <Section title="Twitter Card" description="Rich previews when your posts are shared on Twitter/X">
        <Toggle checked={settings.twitterCardEnabled} onChange={(v) => updateSettings({ twitterCardEnabled: v })}
          label="Enable Twitter Card" description="Add Twitter Card meta tags to posts." />
        {settings.twitterCardEnabled && (
          <>
            <Field label="Card Type">
              <select value={settings.twitterCardType} onChange={(e) => updateSettings({ twitterCardType: e.target.value })} className={inputCls}>
                <option value="summary">Summary Card</option>
                <option value="summary_large_image">Summary with Large Image</option>
              </select>
            </Field>
            <Field label="Twitter Site (@handle)">
              <input type="text" value={settings.twitterSite} onChange={(e) => updateSettings({ twitterSite: e.target.value })}
                className={inputCls} placeholder="@yourtwitterhandle" />
            </Field>
          </>
        )}
      </Section>

      <Section title="Facebook Integration">
        <Field label="Facebook App ID" hint="Used for Facebook Insights and Open Graph.">
          <input type="text" value={settings.facebookAppId} onChange={(e) => updateSettings({ facebookAppId: e.target.value })}
            className={inputCls} placeholder="123456789012345" />
        </Field>
      </Section>

    </SettingsShell>
  )
}
