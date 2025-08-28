import React from 'react'
import { clsx } from 'clsx'

export default function Card({ 
  className, 
  variant = 'default', 
  children, 
  ...props 
}) {
  return (
    <div
      className={clsx(
        "bg-surface rounded-lg border border-gray-200",
        variant === 'elevated' && "shadow-card",
        variant === 'default' && "shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={clsx("p-lg border-b border-gray-200", className)} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={clsx("p-lg", className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={clsx("p-lg border-t border-gray-200", className)} {...props}>
      {children}
    </div>
  )
}