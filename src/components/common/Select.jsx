import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'

export const Select = ({ label, options, value, onChange, error, className, ...props }) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options.find((opt) => opt.value === value)

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            'w-full px-3 py-2 border rounded-lg bg-white text-left text-text-primary',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            'flex items-center justify-between',
            error ? 'border-error focus:ring-error' : 'border-border'
          )}
        >
          <span>{selectedOption?.label || 'Select...'}</span>
          <ChevronDown className={clsx('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-lg z-10">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={clsx(
                  'w-full px-3 py-2 text-left text-sm hover:bg-bg-light transition-colors',
                  value === option.value && 'bg-primary text-white hover:bg-primary-dark'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  )
}
