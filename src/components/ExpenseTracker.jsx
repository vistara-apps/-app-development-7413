import React, { useState } from 'react'
import { format } from 'date-fns'
import { Plus, Edit2, Trash2, Receipt } from 'lucide-react'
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

export default function ExpenseTracker({ trip }) {
  const { state, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    isShared: false,
    splitWithUserIds: []
  })

  const tripExpenses = state.expenses
    .filter(e => e.tripId === trip.tripId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description.trim() || !formData.amount || !formData.category) return

    const expenseData = {
      ...formData,
      tripId: trip.tripId,
      amount: parseFloat(formData.amount),
      description: formData.description.trim()
    }

    if (editingExpense) {
      dispatch({
        type: 'UPDATE_EXPENSE',
        payload: {
          ...expenseData,
          expenseId: editingExpense.expenseId
        }
      })
    } else {
      dispatch({
        type: 'ADD_EXPENSE',
        payload: expenseData
      })
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      isShared: false,
      splitWithUserIds: []
    })
    setEditingExpense(null)
    setIsModalOpen(false)
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setFormData({
      description: expense.description,
      amount: expense.amount.toString(),
      category: expense.category,
      date: expense.date.split('T')[0],
      isShared: expense.isShared || false,
      splitWithUserIds: expense.splitWithUserIds || []
    })
    setIsModalOpen(true)
  }

  const handleDelete = (expenseId) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      dispatch({
        type: 'DELETE_EXPENSE',
        payload: expenseId
      })
    }
  }

  const totalExpenses = tripExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="subheading text-text-primary">Expenses</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {tripExpenses.length === 0 ? (
        <Card>
          <CardContent className="text-center space-y-md py-xl">
            <Receipt className="h-16 w-16 text-text-secondary mx-auto" />
            <p className="body text-text-secondary">No expenses tracked yet</p>
            <p className="caption text-text-secondary">
              Start logging your travel expenses to keep track of your spending
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Expense
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-md">
            {tripExpenses.map((expense) => (
              <Card key={expense.expenseId}>
                <CardContent className="space-y-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="body font-medium text-text-primary">
                          {expense.description}
                        </h3>
                        {expense.isShared && (
                          <span className="px-2 py-1 bg-accent text-white caption rounded">
                            Shared
                          </span>
                        )}
                      </div>
                      <p className="caption text-text-secondary">{expense.category}</p>
                      <p className="caption text-text-secondary">
                        {format(new Date(expense.date), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-md">
                      <span className="subheading text-text-primary">
                        {trip.currency} {expense.amount.toFixed(2)}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(expense)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(expense.expenseId)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card variant="elevated" className="bg-gradient-to-r from-accent to-green-600 text-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="subheading text-white">Total Spent</span>
                <span className="subheading text-white">
                  {trip.currency} {totalExpenses.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={resetForm}
        title={editingExpense ? 'Edit Expense' : 'Add Expense'}
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-md">
          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="e.g., Dinner at restaurant"
            required
          />

          <Input
            label={`Amount (${trip.currency})`}
            name="amount"
            type="number"
            step="0.01"
            min="0"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="0.00"
            required
          />

          <div className="space-y-1">
            <label className="block caption font-medium text-text-primary">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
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
            label="Date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isShared"
              name="isShared"
              checked={formData.isShared}
              onChange={handleInputChange}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="isShared" className="caption text-text-primary">
              This is a shared expense
            </label>
          </div>

          <div className="flex space-x-md pt-md">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={resetForm}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editingExpense ? 'Update' : 'Add'} Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}