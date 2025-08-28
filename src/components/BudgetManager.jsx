import React, { useState } from 'react'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from './Card'
import Button from './Button'
import Input from './Input'
import Modal from './Modal'

const defaultCategories = [
  'Flights',
  'Accommodation',
  'Food & Dining',
  'Transportation',
  'Activities',
  'Shopping',
  'Miscellaneous'
]

export default function BudgetManager({ trip }) {
  const { state, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    categoryName: '',
    estimatedCost: ''
  })

  const tripBudgetItems = state.budgetItems.filter(b => b.tripId === trip.tripId)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.categoryName.trim() || !formData.estimatedCost) return

    dispatch({
      type: 'ADD_BUDGET_ITEM',
      payload: {
        tripId: trip.tripId,
        categoryName: formData.categoryName.trim(),
        estimatedCost: parseFloat(formData.estimatedCost)
      }
    })

    setFormData({ categoryName: '', estimatedCost: '' })
    setIsModalOpen(false)
  }

  const totalBudget = tripBudgetItems.reduce((sum, item) => sum + item.estimatedCost, 0)

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="subheading text-text-primary">Budget Categories</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {tripBudgetItems.length === 0 ? (
        <Card>
          <CardContent className="text-center space-y-md py-xl">
            <p className="body text-text-secondary">No budget categories yet</p>
            <p className="caption text-text-secondary">
              Add budget categories to start planning your trip expenses
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Category
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-md">
            {tripBudgetItems.map((item) => (
              <Card key={item.budgetItemId}>
                <CardContent className="flex items-center justify-between">
                  <div>
                    <h3 className="body font-medium text-text-primary">{item.categoryName}</h3>
                  </div>
                  <div className="flex items-center space-x-md">
                    <span className="body text-text-primary">
                      {trip.currency} {item.estimatedCost.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card variant="elevated" className="bg-gradient-to-r from-primary to-blue-600 text-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="subheading text-white">Total Budget</span>
                <span className="subheading text-white">
                  {trip.currency} {totalBudget.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Budget Category"
      >
        <form onSubmit={handleSubmit} className="space-y-md">
          <div className="space-y-1">
            <label className="block caption font-medium text-text-primary">
              Category
            </label>
            <select
              name="categoryName"
              value={formData.categoryName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md body bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            >
              <option value="">Select a category</option>
              {defaultCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <Input
            label={`Estimated Cost (${trip.currency})`}
            name="estimatedCost"
            type="number"
            step="0.01"
            min="0"
            value={formData.estimatedCost}
            onChange={handleInputChange}
            placeholder="0.00"
            required
          />

          <div className="flex space-x-md pt-md">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Category
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}