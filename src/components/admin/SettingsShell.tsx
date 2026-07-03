'use client'

import { useState } from 'react'
import AdminShell, { PrimaryButton } from '@/components/admin/AdminShell'
import SettingsNav from '@/components/admin/SettingsNav'

// ---------------------------------------------------------------------------
// Shared input primitives used across all settings pages
// ---------------------------------------------------------------------------

export const inputCls =
  'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800 transition-colors'

export const textareaCls =
  'w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800 transition-colors resize-none'

/** Labelled form field wrapper */
export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1.5">{hint}</p>}
    </div>
  )
}

/** Toggle switch */
export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-slate-800">{label}</div>
        {description && <div className="text-xs text-slate-400 mt-0.5">{description}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 ${
          checked ? 'bg-indigo-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

/** Section card */
export function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
      </div>
      <div className="px-6 py-5 space-y-5">{children}</div>
    </div>
  )
}

/** Save button with loading state */
export function SaveButton({
  isSaving,
  onClick,
}: {
  isSaving: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isSaving}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
    >
      {isSaving ? (
        <>
          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          Saving…
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
          </svg>
          Save Changes
        </>
      )}
    </button>
  )
}

// ---------------------------------------------------------------------------
// SettingsShell — wraps AdminShell and adds the settings sidebar
// ---------------------------------------------------------------------------

interface SettingsShellProps {
  title: string
  subtitle?: string
  isSaving: boolean
  onSave: () => void
  children: React.ReactNode
}

export default function SettingsShell({
  title,
  subtitle,
  isSaving,
  onSave,
  children,
}: SettingsShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <AdminShell
      title={`Settings › ${title}`}
      action={<SaveButton isSaving={isSaving} onClick={onSave} />}
    >
      <div className="flex gap-6 min-h-full">
        {/* Settings sidebar — desktop */}
        <aside className="hidden lg:flex flex-col w-56 flex-shrink-0">
          <div className="bg-slate-900 rounded-2xl overflow-hidden sticky top-0">
            <div className="px-4 pt-4 pb-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 px-3 mb-1">
                Settings
              </p>
            </div>
            <SettingsNav />
            <div className="h-4" />
          </div>
        </aside>

        {/* Mobile nav toggle */}
        <div className="lg:hidden mb-4 w-full">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors w-full"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            Settings Navigation
          </button>
          {mobileNavOpen && (
            <div className="mt-2 bg-slate-900 rounded-2xl overflow-hidden">
              <SettingsNav />
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Page header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl font-bold text-slate-900">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
            <SaveButton isSaving={isSaving} onClick={onSave} />
          </div>

          <div className="space-y-5">{children}</div>
        </div>
      </div>
    </AdminShell>
  )
}
