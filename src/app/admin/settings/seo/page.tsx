'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls, textareaCls } from '@/components/admin/SettingsShell'

export default function SeoSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)
  const [robotsContent, setRobotsContent] = useState(settings.robotsTxt)

  const handleSave = async () => {
    setIsSaving(true)
    try { updateSettings({ robotsTxt: robotsContent }); await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  const generateDefaultRobots = () => {
    const txt = `User-agent: *\nAllow: /\n\nUser-agent: *\nDisallow: /admin/\nDisallow: /login/\n\nSitemap: ${settings.siteUrl}/sitemap.xml`
    setRobotsContent(txt)
    updateSettings({ robotsTxt: txt })
  }

  const descLen = settings.metaDescription.length

  return (
    <SettingsShell title="SEO" subtitle="Meta tags, analytics, sitemap, and robots.txt" isSaving={isSaving} onSave={handleSave}>

      {/* Google Search Preview */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Google Search Preview</p>
        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
          <p className="text-blue-600 text-lg font-medium truncate">
            {settings.metaTitle.replace('{title}', 'Home').replace('{siteTitle}', settings.siteTitle)}
          </p>
          <p className="text-emerald-600 text-sm">{settings.siteUrl}</p>
          <p className="text-slate-500 text-sm mt-1 line-clamp-2">{settings.metaDescription || 'No description set.'}</p>
        </div>
      </div>

      <Section title="Meta Tags" description="Default title and description for pages without their own">
        <Field label="Meta Title Template" hint={`Use {title} for page title and {siteTitle} for site name.`}>
          <input type="text" value={settings.metaTitle} onChange={(e) => updateSettings({ metaTitle: e.target.value })}
            className={inputCls} placeholder="{title} | {siteTitle}" />
        </Field>
        <Field label="Meta Description">
          <textarea value={settings.metaDescription} onChange={(e) => updateSettings({ metaDescription: e.target.value })}
            className={textareaCls} rows={3} placeholder="A brief description of your site…" />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-slate-400">{descLen}/160 characters</span>
            <span className={`text-xs font-medium ${descLen > 160 ? 'text-red-500' : 'text-emerald-500'}`}>
              {descLen > 160 ? 'Too long' : 'Good'}
            </span>
          </div>
        </Field>
      </Section>

      <Section title="Google Analytics" description="Track visitors with Google Analytics">
        <Field label="Measurement ID" hint="Your GA4 Measurement ID (e.g. G-XXXXXXXXXX). Added to all pages.">
          <div className="flex gap-2">
            <input type="text" value={settings.googleAnalyticsId} onChange={(e) => updateSettings({ googleAnalyticsId: e.target.value })}
              className={inputCls + ' flex-1'} placeholder="G-XXXXXXXXXX" />
            {settings.googleAnalyticsId && (
              <button type="button" onClick={() => navigator.clipboard.writeText(settings.googleAnalyticsId)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
                Copy
              </button>
            )}
          </div>
        </Field>
      </Section>

      <Section title="Sitemap" description="XML sitemap helps search engines index your content">
        <Toggle checked={settings.sitemapEnabled} onChange={(v) => updateSettings({ sitemapEnabled: v })}
          label="Enable XML Sitemap" description="Auto-generate a sitemap at /sitemap.xml" />
        {settings.sitemapEnabled && (
          <div className="flex items-center gap-3 bg-slate-50 rounded-xl border border-slate-200 px-4 py-3">
            <code className="text-sm text-indigo-600 flex-1">{settings.siteUrl}/sitemap.xml</code>
            <button type="button" onClick={() => navigator.clipboard.writeText(`${settings.siteUrl}/sitemap.xml`)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">Copy</button>
          </div>
        )}
      </Section>

      <Section title="Robots.txt" description="Control how search engines crawl your site">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-slate-700">Content</p>
          <button type="button" onClick={generateDefaultRobots}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            Generate Default
          </button>
        </div>
        <textarea value={robotsContent} onChange={(e) => setRobotsContent(e.target.value)}
          className={textareaCls + ' font-mono text-xs'} rows={8}
          placeholder={'User-agent: *\nAllow: /'} />
        <p className="text-xs text-slate-400">Served at <code className="text-indigo-600">{settings.siteUrl}/robots.txt</code></p>
      </Section>

      <Section title="Open Graph" description="Controls how your site looks when shared on social media">
        <Field label="OG Title Template">
          <input type="text" value={settings.metaTitle} onChange={(e) => updateSettings({ metaTitle: e.target.value })}
            className={inputCls} placeholder="{title} | {siteTitle}" />
        </Field>
        <Field label="OG Description">
          <textarea value={settings.metaDescription} onChange={(e) => updateSettings({ metaDescription: e.target.value })}
            className={textareaCls} rows={2} />
        </Field>
        <Field label="OG Image URL" hint="Recommended: 1200×630px">
          <input type="url" value={settings.siteLogo} onChange={(e) => updateSettings({ siteLogo: e.target.value })}
            className={inputCls} placeholder="https://yourblog.com/og-image.jpg" />
        </Field>
      </Section>

    </SettingsShell>
  )
}

// ---- dead code removed ----
