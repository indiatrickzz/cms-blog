'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls, textareaCls } from '@/components/admin/SettingsShell'

export default function CommentsSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try { await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  return (
    <SettingsShell title="Comments" subtitle="Moderation, spam protection, and submission rules" isSaving={isSaving} onSave={handleSave}>

      <Section title="General" description="Enable and configure the comment system">
        <Toggle checked={settings.commentsEnabled} onChange={(v) => updateSettings({ commentsEnabled: v })}
          label="Enable Comments" description="Allow visitors to post comments on blog posts." />
        {settings.commentsEnabled && (
          <>
            <Toggle checked={settings.commentModeration} onChange={(v) => updateSettings({ commentModeration: v })}
              label="Comment Moderation" description="Comments must be manually approved before appearing." />
            <Toggle checked={settings.nestedCommentsEnabled} onChange={(v) => updateSettings({ nestedCommentsEnabled: v })}
              label="Nested Comments" description="Allow users to reply to existing comments." />
            <Toggle checked={settings.enableAvatars} onChange={(v) => updateSettings({ enableAvatars: v })}
              label="Show Avatars" description="Display user avatars in comments." />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Max Nesting Level">
                <select value={settings.maxNestingLevel} onChange={(e) => updateSettings({ maxNestingLevel: parseInt(e.target.value) })} className={inputCls}>
                  {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} level{n > 1 ? 's' : ''}</option>)}
                </select>
              </Field>
              <Field label="Comments Per Page">
                <input type="number" min={5} max={100} value={settings.commentsPerPage}
                  onChange={(e) => updateSettings({ commentsPerPage: parseInt(e.target.value) || 20 })} className={inputCls} />
              </Field>
            </div>
          </>
        )}
      </Section>

      <Section title="Submission Rules" description="What commenters are required to provide">
        <Toggle checked={settings.requireName} onChange={(v) => updateSettings({ requireName: v })}
          label="Require Name" description="Commenters must provide their name." />
        <Toggle checked={settings.requireEmail} onChange={(v) => updateSettings({ requireEmail: v })}
          label="Require Email" description="Commenters must provide their email address." />
        <Toggle checked={settings.allowAnonymous} onChange={(v) => updateSettings({ allowAnonymous: v })}
          label="Allow Anonymous Comments" description="Allow comments without logging in." />
        <Toggle checked={settings.closeCommentsAfter} onChange={(v) => updateSettings({ closeCommentsAfter: v })}
          label="Auto-close Comments" description="Automatically close comments after a set number of days." />
        {settings.closeCommentsAfter && (
          <Field label="Close After (days)">
            <input type="number" min={1} max={365} value={settings.closeCommentsDays}
              onChange={(e) => updateSettings({ closeCommentsDays: parseInt(e.target.value) || 30 })} className={inputCls} />
          </Field>
        )}
      </Section>

      <Section title="Spam Protection" description="Filters to reduce spam comments">
        <Toggle checked={settings.akismetEnabled} onChange={(v) => updateSettings({ akismetEnabled: v })}
          label="Enable Akismet" description="Use Akismet API for automatic spam detection." />
        {settings.akismetEnabled && (
          <Field label="Akismet API Key" hint="Get your key at akismet.com">
            <input type="text" value={settings.akismetApiKey} onChange={(e) => updateSettings({ akismetApiKey: e.target.value })}
              className={inputCls} placeholder="your-akismet-api-key" />
          </Field>
        )}
        <Field label="Max Links Allowed" hint="Comments with more links are held for moderation.">
          <input type="number" min={0} max={10} value={settings.maxLinks}
            onChange={(e) => updateSettings({ maxLinks: parseInt(e.target.value) || 2 })} className={inputCls} />
        </Field>
        <Field label="Spam Keywords" hint="One keyword per line. Comments containing these are flagged.">
          <textarea value={settings.spamKeywords} onChange={(e) => updateSettings({ spamKeywords: e.target.value })}
            className={textareaCls} rows={4} placeholder="casino&#10;viagra&#10;buy now" />
        </Field>
        <Field label="Blocked Emails" hint="One email per line. Comments from these are rejected.">
          <textarea value={settings.blacklistEmails} onChange={(e) => updateSettings({ blacklistEmails: e.target.value })}
            className={textareaCls} rows={3} placeholder="spam@example.com" />
        </Field>
      </Section>

      <Section title="Disqus Integration" description="Replace the built-in comment system with Disqus">
        <Toggle checked={settings.disqusShortname !== ''} onChange={(v) => { if (!v) updateSettings({ disqusShortname: '' }) }}
          label="Enable Disqus" description="Use Disqus instead of the built-in comment system." />
        {settings.disqusShortname !== '' && (
          <Field label="Disqus Shortname" hint="Found in your Disqus admin panel.">
            <input type="text" value={settings.disqusShortname} onChange={(e) => updateSettings({ disqusShortname: e.target.value })}
              className={inputCls} placeholder="your-site-shortname" />
          </Field>
        )}
      </Section>

    </SettingsShell>
  )
}
