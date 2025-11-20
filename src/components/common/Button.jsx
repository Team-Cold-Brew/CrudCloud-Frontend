import React from 'react'
import clsx from 'clsx'

export const Button = React.forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      icon: Icon,
      className,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'

    const variants = {
      primary: 'bg-primary text-white hover:bg-primary-dark focus:ring-primary disabled:bg-gray-400',
      secondary: 'bg-border text-text-primary hover:bg-gray-300 focus:ring-primary disabled:bg-gray-200',
      danger: 'bg-error text-white hover:bg-red-700 focus:ring-error disabled:bg-gray-400',
      ghost: 'text-primary hover:bg-blue-50 focus:ring-primary disabled:text-gray-400',
      outline: 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-primary disabled:bg-gray-200',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading ? (
          <span className="inline-flex items-center">
            <span className="animate-spin h-4 w-4 mr-2 border-2 border-current border-t-transparent rounded-full" />
            Loading...
          </span>
        ) : (
          <>
            {Icon && <Icon className="w-4 h-4 mr-2" />}
            {children}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
