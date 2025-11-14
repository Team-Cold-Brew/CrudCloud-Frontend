import React from 'react'
import clsx from 'clsx'

export const Input = React.forwardRef(
  ({ label, error, type = 'text', className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-text-primary mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={clsx(
            'w-full px-3 py-2 border rounded-lg bg-white text-text-primary placeholder-text-secondary',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            'disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed',
            error ? 'border-error focus:ring-error' : 'border-border',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
