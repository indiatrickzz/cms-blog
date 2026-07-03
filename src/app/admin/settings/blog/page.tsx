'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls } from '@/components/admin/SettingsShell'

const categoryOptions = [
  { value: 'uncategorized', label: 'Uncategorized' },
  { value: 'technology', label: 'Technology' },
  { value: 'design', label: 'Design' },
  { value: 'business', label: 'Business' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'tutorial', label: 'Tutorial' },
]

const authorOptions = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Editor', label: 'Editor' },
  { value: 'Guest', label: 'Guest' },
]

export default function BlogSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await saveSettings()
    } catch (error) {
      console.error('Failed to save settings:', error)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <SettingsShell title="Blog" subtitle="Post display, defaults, content, and RSS feed" isSaving={isSaving} onSave={handleSave}>

      <Section title="Post Display" description="How posts appear on archive and listing pages">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Posts Per Page" hint="Number of posts shown per archive page.">
            <input type="number" min={1} max={100} value={settings.postsPerPage}
              onChange={(e) => updateSettings({ postsPerPage: parseInt(e.target.value) || 10 })} className={inputCls} />
          </Field>
          <Field label="Post Sorting">
            <select value={settings.postSorting} onChange={(e) => updateSettings({ postSorting: e.target.value })} className={inputCls}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
              <option value="views">Most Viewed</option>
            </select>
          </Field>
        </div>
        <Toggle checked={settings.featuredPostsEnabled} onChange={(v) => updateSettings({ featuredPostsEnabled: v })}
          label="Show Featured Posts" description="Display featured posts at the top of archive pages." />
        <Toggle checked={settings.relatedPostsEnabled} onChange={(v) => updateSettings({ relatedPostsEnabled: v })}
          label="Show Related Posts" description="Display related posts at the end of each post." />
        <Toggle checked={settings.readingTimeEnabled} onChange={(v) => updateSettings({ readingTimeEnabled: v })}
          label="Show Reading Time" description="Display estimated reading time for each post." />
      </Section>

      <Section title="Default Values" description="Fallback values for posts without explicit settings">
        <Field label="Default Category">
          <select value={settings.defaultCategory} onChange={(e) => updateSettings({ defaultCategory: e.target.value })} className={inputCls}>
            {categoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field label="Default Author">
          <select value={settings.defaultAuthor} onChange={(e) => updateSettings({ defaultAuthor: e.target.value })} className={inputCls}>
            {authorOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
      </Section>

      <Section title="Post Content" description="Content processing and media options">
        <Toggle checked={settings.allowHtml} onChange={(v) => updateSettings({ allowHtml: v })}
          label="Allow HTML in Posts" description="Allow authors to use raw HTML in post content." />
        <Toggle checked={settings.autoEmbedVideos} onChange={(v) => updateSettings({ autoEmbedVideos: v })}
          label="Auto-embed Videos" description="Convert YouTube/Vimeo links to embedded players." />
        <Toggle checked={settings.autoGenerateExcerpts} onChange={(v) => updateSettings({ autoGenerateExcerpts: v })}
          label="Auto-generate Excerpts" description="Generate excerpts from post content if none is provided." />
        <Toggle checked={settings.lazyLoadImages} onChange={(v) => updateSettings({ lazyLoadImages: v })}
          label="Lazy Load Images" description="Load images only when they scroll into view." />
        <Toggle checked={settings.addImageCaptions} onChange={(v) => updateSettings({ addImageCaptions: v })}
          label="Add Image Captions" description="Automatically add captions from alt text." />
        <Field label="Excerpt Length (characters)">
          <input type="number" min={10} max={500} value={settings.excerptLength}
            onChange={(e) => updateSettings({ excerptLength: parseInt(e.target.value) || 150 })}
            disabled={!settings.autoGenerateExcerpts} className={inputCls + ' disabled:opacity-50'} />
        </Field>
      </Section>

      <Section title="RSS Feed" description="Syndication feed for your blog">
        <Toggle checked={settings.rssEnabled} onChange={(v) => updateSettings({ rssEnabled: v })}
          label="Enable RSS Feed" description="Generate an RSS feed at /rss.xml" />
        {settings.rssEnabled && (
          <>
            <Field label="Items in Feed" hint="Number of posts included in the RSS feed.">
              <input type="number" min={1} max={100} value={settings.rssItemCount}
                onChange={(e) => updateSettings({ rssItemCount: parseInt(e.target.value) || 20 })} className={inputCls} />
            </Field>
            <Toggle checked={settings.rssFullContent} onChange={(v) => updateSettings({ rssFullContent: v })}
              label="Full Content in Feed" description="Include full post content instead of just excerpts." />
            <div className="flex items-center gap-3 bg-slate-50 rounded-xl border border-slate-200 px-4 py-3">
              <code className="text-sm text-indigo-600 flex-1">{settings.siteUrl}/rss.xml</code>
              <button type="button" onClick={() => navigator.clipboard.writeText(`${settings.siteUrl}/rss.xml`)}
                className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">Copy</button>
            </div>
          </>
        )}
      </Section>

    </SettingsShell>
  )
}
