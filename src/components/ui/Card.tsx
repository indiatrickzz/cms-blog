import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  gradient?: boolean
  glassmorphism?: boolean
}

export function Card({ children, className = '', hover = false, gradient = false, glassmorphism = false }: CardProps) {
  const baseStyles = 'rounded-2xl transition-all duration-300'
  const hoverStyles = hover ? 'hover:shadow-2xl hover:-translate-y-1 cursor-pointer' : ''
  const gradientStyles = gradient ? 'bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950' : 'bg-white dark:bg-gray-800'
  const glassStyles = glassmorphism ? 'backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 border border-white/20' : 'shadow-lg'
  
  return (
    <div className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${glassStyles} ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 border-b border-gray-200 dark:border-gray-700 ${className}`}>{children}</div>
}

export function CardBody({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 ${className}`}>{children}</div>
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 border-t border-gray-200 dark:border-gray-700 ${className}`}>{children}</div>
}
