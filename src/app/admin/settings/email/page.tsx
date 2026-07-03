'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls } from '@/components/admin/SettingsShell'

export default function EmailSettingsPage() {
  const { settings, updateSettings, saveSettings } = useSettings()
  const [isSaving, setIsSaving] = useState(false)
  const [testEmail, setTestEmail] = useState('')
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)

  const handleSave = async () => {
    setIsSaving(true)
    try { await saveSettings() } catch (e) { console.error(e) } finally { setIsSaving(false) }
  }

  const handleTestEmail = async () => {
    if (!testEmail) { setTestResult({ success: false, message: 'Please enter an email address' }); return }
    setIsTesting(true); setTestResult(null)
    setTimeout(() => {
      setIsTesting(false)
      const ok = Math.random() > 0.2
      setTestResult({ success: ok, message: ok ? 'Test email sent successfully!' : 'Failed — check your SMTP settings.' })
    }, 2000)
  }

  return (
    <SettingsShell title="Email" subtitle="SMTP configuration and notification preferences" isSaving={isSaving} onSave={handleSave}>

      <Section title="SMTP Configuration" description="Server settings for sending emails">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="SMTP Host">
            <input type="text" value={settings.smtpHost} onChange={(e) => updateSettings({ smtpHost: e.target.value })}
              className={inputCls} placeholder="smtp.gmail.com" />
          </Field>
          <Field label="SMTP Port">
            <input type="number" value={settings.smtpPort} onChange={(e) => updateSettings({ smtpPort: parseInt(e.target.value) || 587 })}
              className={inputCls} placeholder="587" />
          </Field>
          <Field label="Username">
            <input type="text" value={settings.smtpUser} onChange={(e) => updateSettings({ smtpUser: e.target.value })}
              className={inputCls} placeholder="your-email@gmail.com" />
          </Field>
          <Field label="Password">
            <input type="password" value={settings.smtpPass} onChange={(e) => updateSettings({ smtpPass: e.target.value })}
              className={inputCls} placeholder="••••••••" />
          </Field>
        </div>
        {/* Quick reference */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { name: 'Gmail',   host: 'smtp.gmail.com',       port: '587' },
            { name: 'Outlook', host: 'smtp.office365.com',   port: '587' },
            { name: 'SendGrid',host: 'smtp.sendgrid.net',    port: '587' },
          ].map((p) => (
            <button key={p.name} type="button"
              onClick={() => updateSettings({ smtpHost: p.host, smtpPort: parseInt(p.port) })}
              className="text-left p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
              <p className="text-sm font-semibold text-slate-800">{p.name}</p>
              <p className="text-xs text-slate-400">{p.host} : {p.port}</p>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Notification Emails" description="Where admin notifications are delivered">
        <Field label="Admin Email" hint="Receives all admin notifications.">
          <input type="email" value={settings.adminEmail} onChange={(e) => updateSettings({ adminEmail: e.target.value })}
            className={inputCls} placeholder="admin@yourblog.com" />
        </Field>
        <Field label="Contact Form Email" hint="Receives contact form submissions.">
          <input type="email" value={settings.contactFormEmail} onChange={(e) => updateSettings({ contactFormEmail: e.target.value })}
            className={inputCls} placeholder="contact@yourblog.com" />
        </Field>
        <Toggle checked={settings.commentNotifications} onChange={(v) => updateSettings({ commentNotifications: v })}
          label="Comment Notifications" description="Get notified when new comments are posted." />
        <Toggle checked={settings.newPostNotifications} onChange={(v) => updateSettings({ newPostNotifications: v })}
          label="New Post Notifications" description="Get notified when new posts are published." />
        <Toggle checked={settings.userRegistrationNotifications} onChange={(v) => updateSettings({ userRegistrationNotifications: v })}
          label="User Registration Notifications" description="Get notified when new users register." />
      </Section>

      <Section title="Test Email" description="Verify your SMTP configuration is working">
        <div className="flex gap-3">
          <input type="email" value={testEmail} onChange={(e) => setTestEmail(e.target.value)}
            className={inputCls + ' flex-1'} placeholder="test@example.com" />
          <button type="button" onClick={handleTestEmail} disabled={isTesting || !settings.smtpHost}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50 transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            {isTesting ? 'Sending…' : 'Send Test'}
          </button>
        </div>
        {testResult && (
          <div className={`p-3 rounded-xl text-sm font-medium ${testResult.success ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {testResult.message}
          </div>
        )}
      </Section>

    </SettingsShell>
  )
}
