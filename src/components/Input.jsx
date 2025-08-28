import React from 'react'
import { clsx } from 'clsx'

export default function Input({ 
  className, 
  label, 
  error, 
  ...props 
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block caption font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        className={clsx(
          "w-full px-3 py-2 border rounded-md body bg-surface text-text-primary placeholder-text-secondary",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
          "disabled:opacity-50 disabled:bg-gray-100",
          error && "border-red-500 focus:ring-red-500",
          !error && "border-gray-300",
          className
        )}
        {...props}
      />
      {error && (
        <p className="caption text-red-500">{error}</p>
      )}
    </div>
  )
}