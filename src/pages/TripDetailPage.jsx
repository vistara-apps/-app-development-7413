import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { ArrowLeft, Plus, BarChart3, Users, DollarSign } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs'
import Button from '../components/Button'
import BudgetManager from '../components/BudgetManager'
import ExpenseTracker from '../components/ExpenseTracker'
import AnalysisView from '../components/AnalysisView'
import SharedExpenses from '../components/SharedExpenses'

export default function TripDetailPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  
  const [activeTab, setActiveTab] = useState('budget')
  
  const trip = state.trips.find(t => t.tripId === tripId)
  const tripExpenses = state.expenses.filter(e => e.tripId === tripId)
  const tripBudgetItems = state.budgetItems.filter(b => b.tripId === tripId)
  
  useEffect(() => {
    if (trip) {
      dispatch({
        type: 'SET_CURRENT_TRIP',
        payload: trip
      })
    }
  }, [trip, dispatch])

  if (!trip) {
    return (
      <div className="text-center space-y-md">
        <h2 className="heading text-text-primary">Trip not found</h2>
        <Button onClick={() => navigate('/trips')}>
          Back to Trips
        </Button>
      </div>
    )
  }

  const totalBudget = tripBudgetItems.reduce((sum, item) => sum + item.estimatedCost, 0)
  const totalSpent = tripExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="space-y-lg">
      {/* Header */}
      <div className="flex items-center space-x-md">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/trips')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Trips
        </Button>
      </div>

      <div className="space-y-md">
        <h1 className="heading text-text-primary">{trip.tripName}</h1>
        <div className="flex flex-wrap gap-md text-text-secondary">
          <span className="caption">
            {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
          </span>
          <span className="caption">•</span>
          <span className="caption">Currency: {trip.currency}</span>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-md">
          <div className="bg-surface rounded-lg p-md border border-gray-200">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span className="caption text-text-secondary">Total Budget</span>
            </div>
            <p className="subheading text-text-primary">{trip.currency} {totalBudget.toFixed(2)}</p>
          </div>
          <div className="bg-surface rounded-lg p-md border border-gray-200">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-accent" />
              <span className="caption text-text-secondary">Total Spent</span>
            </div>
            <p className="subheading text-text-primary">{trip.currency} {totalSpent.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="budget" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>

        <TabsContent value="budget">
          <BudgetManager trip={trip} />
        </TabsContent>

        <TabsContent value="expenses">
          <ExpenseTracker trip={trip} />
        </TabsContent>

        <TabsContent value="analysis">
          <AnalysisView trip={trip} />
        </TabsContent>

        <TabsContent value="shared">
          <SharedExpenses trip={trip} />
        </TabsContent>
      </Tabs>
    </div>
  )
}