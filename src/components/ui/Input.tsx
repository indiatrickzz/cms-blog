import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export function Input({ label, error, icon, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }}>
            {icon}
          </div>
        )}
        <input
          className={`w-full px-4 py-2.5 rounded-xl border transition-all outline-none focus:ring-2 focus:ring-offset-2 ${
            icon ? 'pl-10' : ''
          } ${
            error 
              ? 'border-red-500 focus:ring-red-500' 
              : 'focus:ring-[var(--accent)]'
          } ${className}`}
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: error ? '#ef4444' : 'var(--border)',
            color: 'var(--text-primary)',
          }}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}
