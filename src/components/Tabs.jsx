import React, { useState } from 'react'
import { clsx } from 'clsx'

export function Tabs({ defaultValue, children, onValueChange }) {
  const [activeTab, setActiveTab] = useState(defaultValue)

  const handleTabChange = (value) => {
    setActiveTab(value)
    onValueChange?.(value)
  }

  return (
    <div className="space-y-lg">
      {React.Children.map(children, child => 
        React.cloneElement(child, { activeTab, onTabChange: handleTabChange })
      )}
    </div>
  )
}

export function TabsList({ children, activeTab, onTabChange }) {
  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-md">
      {React.Children.map(children, child => 
        React.cloneElement(child, { activeTab, onTabChange })
      )}
    </div>
  )
}

export function TabsTrigger({ value, children, activeTab, onTabChange }) {
  const isActive = activeTab === value

  return (
    <button
      className={clsx(
        "px-4 py-2 body font-medium rounded transition-colors duration-150",
        isActive 
          ? "bg-surface text-primary shadow-sm" 
          : "text-text-secondary hover:text-text-primary"
      )}
      onClick={() => onTabChange(value)}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, activeTab, children }) {
  if (activeTab !== value) return null

  return (
    <div className="animate-fade-in">
      {children}
    </div>
  )
}