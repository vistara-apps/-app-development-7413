import React from 'react'
import { cva } from 'class-variance-authority'
import { clsx } from 'clsx'

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md body font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-blue-600 focus:ring-primary",
        secondary: "bg-gray-100 text-text-primary hover:bg-gray-200 focus:ring-gray-500",
        outline: "border border-gray-300 bg-surface text-text-primary hover:bg-gray-50 focus:ring-primary",
        destructive: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500"
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
)

export default function Button({ 
  className, 
  variant, 
  size, 
  children, 
  ...props 
}) {
  return (
    <button
      className={clsx(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  )
}