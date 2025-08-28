import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Menu } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-surface shadow-card border-b border-gray-200">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <span className="heading text-primary">TripSplitter</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`body transition-colors duration-150 ${
                isActive('/') ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/trips" 
              className={`body transition-colors duration-150 ${
                isActive('/trips') || location.pathname.startsWith('/trips') 
                  ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              My Trips
            </Link>
          </div>

          <div className="md:hidden">
            <Menu className="h-6 w-6 text-text-secondary" />
          </div>
        </div>
      </div>
    </nav>
  )
}