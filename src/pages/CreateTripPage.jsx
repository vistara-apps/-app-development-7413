import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

export default function CreateTripPage() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  
  const [formData, setFormData] = useState({
    tripName: '',
    startDate: '',
    endDate: '',
    currency: 'USD'
  })
  
  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.tripName.trim()) {
      newErrors.tripName = 'Trip name is required'
    }
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required'
    }
    
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required'
    }
    
    if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    dispatch({
      type: 'ADD_TRIP',
      payload: formData
    })

    navigate('/trips')
  }

  const currencies = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'AUD', name: 'Australian Dollar' }
  ]

  return (
    <div className="max-w-md mx-auto">
      <Card variant="elevated">
        <CardHeader>
          <h1 className="heading text-text-primary">Create New Trip</h1>
          <p className="body text-text-secondary">
            Set up your trip details to start budgeting and tracking expenses.
          </p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-md">
            <Input
              label="Trip Name"
              name="tripName"
              value={formData.tripName}
              onChange={handleInputChange}
              placeholder="e.g., Paris Summer Vacation"
              error={errors.tripName}
              required
            />
            
            <Input
              label="Start Date"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleInputChange}
              error={errors.startDate}
              required
            />
            
            <Input
              label="End Date"
              name="endDate"
              type="date"
              value={formData.endDate}
              onChange={handleInputChange}
              error={errors.endDate}
              required
            />
            
            <div className="space-y-1">
              <label className="block caption font-medium text-text-primary">
                Currency
              </label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md body bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex space-x-md pt-md">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate('/trips')}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Create Trip
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}