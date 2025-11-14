import React from 'react'
import clsx from 'clsx'

export const Card = ({ children, className, hover = true }) => {
  return (
    <div
      className={clsx(
        'bg-white rounded-lg border border-border p-6 shadow-sm',
        hover && 'hover:shadow-md transition-shadow duration-200',
        className
      )}
    >
      {children}
    </div>
  )
}
