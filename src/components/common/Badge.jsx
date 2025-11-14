import React from 'react'
import clsx from 'clsx'

export const Badge = ({ children, variant = 'primary', size = 'sm' }) => {
  const variants = {
    primary: 'bg-blue-100 text-primary',
    success: 'bg-green-100 text-success',
    error: 'bg-red-100 text-error',
    warning: 'bg-yellow-100 text-warning',
    info: 'bg-cyan-100 text-info',
    neutral: 'bg-gray-100 text-text-secondary',
  }

  const sizes = {
    sm: 'px-2 py-1 text-xs font-medium',
    md: 'px-3 py-1.5 text-sm font-medium',
    lg: 'px-4 py-2 text-base font-medium',
  }

  return (
    <span className={clsx('rounded-full inline-flex items-center', variants[variant], sizes[size])}>
      {children}
    </span>
  )
}
