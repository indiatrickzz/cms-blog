'use client'

import { useState } from 'react'
import { useSettings } from '@/context/SettingsContext'
import SettingsShell, { Section, Field, Toggle, inputCls } from '@/components/admin/SettingsShell'

const SECURITY_HEADERS = [
  { key: 'enableXssProtection',        name: 'X-XSS-Protection',            description: 'Protects against XSS attacks' },
  { key: 'enableFrameGuard',           name: 'X-Frame-Options',             description: 'Prevents clickjacking attacks' },
  { key: 'enableContentTypeNosniff',   name: 'X-Content-Type-Options',      description: 'Prevents MIME type sniffing' },
  { key: 'enableHsts',                 name: 'Strict-Transport-Security',   description: 'Enforces HTTPS connections' },
  { key: 'enableCsp',                  name: 'Content-Security-Policy',     description: 'Prevents XSS and data injection' },
  { key: 'enableReferrerPolicy',       name: 'Referrer-Policy',             description: 'Controls referrer information sent' },
  { key: 'enablePermissionsPolicy',    name: 'Permissions-Policy',          description: 'Controls browser feature access' },
] as const

export default function SecuritySettingsPage() {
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

  // Security score
  const enabledHeaders = SECURITY_HEADERS.filter(h => settings[h.key as keyof typeof settings]).length
  const score = Math.round(
    (Number(settings.twoFactorEnabled) * 20) +
    (Number(settings.requireStrongPassword) * 15) +
    (enabledHeaders / SECURITY_HEADERS.length) * 40 +
    (Number(settings.activityLogging) * 10) +
    (Number(settings.sessionTimeout <= 60) * 15)
  )

  return (
    <SettingsShell title="Security" subtitle="Authentication, passwords, headers, and access control" isSaving={isSaving} onSave={handleSave}>

      {/* Security score card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-6">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.9" fill="none"
              stroke={score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'}
              strokeWidth="3" strokeDasharray={`${score} 100`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-slate-900">{score}%</span>
          </div>
        </div>
        <div>
          <p className="font-bold text-slate-900 text-lg">Security Score</p>
          <p className={`text-sm font-medium ${score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
            {score >= 80 ? 'Strong — well protected' : score >= 60 ? 'Moderate — some improvements needed' : 'Weak — action required'}
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {!settings.twoFactorEnabled && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Enable 2FA</span>}
            {!settings.requireStrongPassword && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Strong passwords</span>}
            {enabledHeaders < 4 && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Security headers</span>}
          </div>
        </div>
      </div>

      <Section title="Login Security" description="Protect against brute-force and unauthorized access">
        <Toggle checked={settings.twoFactorEnabled} onChange={(v) => updateSettings({ twoFactorEnabled: v })}
          label="Two-Factor Authentication (2FA)" description="Require a verification code from an authenticator app." />
        <Toggle checked={settings.rememberMeEnabled} onChange={(v) => updateSettings({ rememberMeEnabled: v })}
          label="Remember Me" description="Allow users to stay logged in for an extended period." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Max Login Attempts" hint="Attempts before account lockout. 0 = disabled.">
            <input type="number" min={0} max={20} value={settings.maxLoginAttempts}
              onChange={(e) => updateSettings({ maxLoginAttempts: parseInt(e.target.value) || 5 })} className={inputCls} />
          </Field>
          <Field label="Lockout Duration (minutes)" hint="How long the account stays locked.">
            <input type="number" min={1} max={1440} value={settings.lockoutDuration}
              onChange={(e) => updateSettings({ lockoutDuration: parseInt(e.target.value) || 15 })} className={inputCls} />
          </Field>
          <Field label="Session Timeout (minutes)" hint="Auto-logout after inactivity.">
            <input type="number" min={5} max={1440} value={settings.sessionTimeout}
              onChange={(e) => updateSettings({ sessionTimeout: parseInt(e.target.value) || 30 })} className={inputCls} />
          </Field>
        </div>
      </Section>

      <Section title="Password Policy" description="Enforce strong password requirements">
        <Toggle checked={settings.requireStrongPassword} onChange={(v) => updateSettings({ requireStrongPassword: v })}
          label="Require Strong Passwords" description="Uppercase, lowercase, number, and special character." />
        <Toggle checked={settings.passwordExpiration} onChange={(v) => updateSettings({ passwordExpiration: v })}
          label="Password Expiration" description="Force users to change passwords periodically." />
        <Toggle checked={settings.preventPasswordReuse} onChange={(v) => updateSettings({ preventPasswordReuse: v })}
          label="Prevent Password Reuse" description="Block reuse of recent passwords." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Minimum Password Length">
            <input type="number" min={4} max={100} value={settings.passwordMinLength}
              onChange={(e) => updateSettings({ passwordMinLength: parseInt(e.target.value) || 8 })} className={inputCls} />
          </Field>
          <Field label="Password History" hint="Number of old passwords to remember.">
            <input type="number" min={0} max={20} value={settings.passwordHistory}
              onChange={(e) => updateSettings({ passwordHistory: parseInt(e.target.value) || 3 })}
              disabled={!settings.preventPasswordReuse} className={inputCls + ' disabled:opacity-50'} />
          </Field>
          {settings.passwordExpiration && (
            <Field label="Expiry Days" hint="Days before password must be changed.">
              <input type="number" min={1} max={365} value={settings.passwordExpiryDays}
                onChange={(e) => updateSettings({ passwordExpiryDays: parseInt(e.target.value) || 90 })} className={inputCls} />
            </Field>
          )}
        </div>
      </Section>

      <Section title="User Registration" description="Control who can create accounts">
        <Toggle checked={settings.enableRegistration} onChange={(v) => updateSettings({ enableRegistration: v })}
          label="Allow User Registration" description="Let visitors create accounts on your site." />
        <Toggle checked={settings.requireEmailVerification} onChange={(v) => updateSettings({ requireEmailVerification: v })}
          label="Email Verification Required" description="Users must verify their email before logging in." />
        <Toggle checked={settings.requireApproval} onChange={(v) => updateSettings({ requireApproval: v })}
          label="Admin Approval Required" description="New registrations need admin approval." />
        <Field label="Default User Role">
          <select value={settings.defaultUserRole} onChange={(e) => updateSettings({ defaultUserRole: e.target.value })} className={inputCls}>
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </Field>
      </Section>

      <Section title="Security Headers" description="HTTP headers that protect against common web attacks">
        <div className="space-y-1">
          {SECURITY_HEADERS.map((h) => (
            <Toggle
              key={h.key}
              checked={!!settings[h.key as keyof typeof settings]}
              onChange={(v) => updateSettings({ [h.key]: v } as any)}
              label={h.name}
              description={h.description}
            />
          ))}
        </div>
      </Section>

      <Section title="Activity Logging" description="Track important actions for audit purposes">
        <Toggle checked={settings.activityLogging} onChange={(v) => updateSettings({ activityLogging: v })}
          label="Enable Activity Logging" description="Log logins, settings changes, and content updates." />
        <Field label="Log Retention (days)" hint="Logs older than this are automatically deleted.">
          <input type="number" min={1} max={3650} value={settings.logRetention}
            onChange={(e) => updateSettings({ logRetention: parseInt(e.target.value) || 90 })}
            disabled={!settings.activityLogging} className={inputCls + ' disabled:opacity-50'} />
        </Field>
      </Section>

      <Section title="Privacy & Legal" description="Cookie consent and legal page links">
        <Toggle checked={settings.cookieConsentEnabled} onChange={(v) => updateSettings({ cookieConsentEnabled: v })}
          label="Cookie Consent Banner" description="Show a cookie consent notice to visitors." />
        {settings.cookieConsentEnabled && (
          <Field label="Consent Banner Text">
            <input type="text" value={settings.cookieConsentText} onChange={(e) => updateSettings({ cookieConsentText: e.target.value })}
              className={inputCls} placeholder="We use cookies to enhance your experience." />
          </Field>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Privacy Policy URL">
            <input type="text" value={settings.privacyPolicyUrl} onChange={(e) => updateSettings({ privacyPolicyUrl: e.target.value })}
              className={inputCls} placeholder="/privacy-policy" />
          </Field>
          <Field label="Terms of Service URL">
            <input type="text" value={settings.termsUrl} onChange={(e) => updateSettings({ termsUrl: e.target.value })}
              className={inputCls} placeholder="/terms" />
          </Field>
        </div>
      </Section>

    </SettingsShell>
  )
}
