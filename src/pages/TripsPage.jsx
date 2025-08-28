import React from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { PlusCircle, MapPin, Calendar, DollarSign } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from '../components/Card'
import Button from '../components/Button'

export default function TripsPage() {
  const { state } = useApp()
  const { trips, expenses } = state

  const getTripExpenseTotal = (tripId) => {
    return expenses
      .filter(expense => expense.tripId === tripId)
      .reduce((total, expense) => total + expense.amount, 0)
  }

  if (trips.length === 0) {
    return (
      <div className="text-center space-y-lg max-w-md mx-auto">
        <div className="space-y-md">
          <MapPin className="h-16 w-16 text-text-secondary mx-auto" />
          <h2 className="heading text-text-primary">No trips yet</h2>
          <p className="body text-text-secondary">
            Start planning your first trip and keep track of all your expenses in one place.
          </p>
        </div>
        <Link to="/trips/new">
          <Button size="lg">
            <PlusCircle className="w-5 h-5 mr-2" />
            Create Your First Trip
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h1 className="heading text-text-primary">My Trips</h1>
        <Link to="/trips/new">
          <Button>
            <PlusCircle className="w-5 h-5 mr-2" />
            New Trip
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {trips.map((trip) => (
          <Link key={trip.tripId} to={`/trips/${trip.tripId}`}>
            <Card variant="elevated" className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <CardHeader>
                <h3 className="subheading text-text-primary">{trip.tripName}</h3>
              </CardHeader>
              <CardContent className="space-y-md">
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Calendar className="h-4 w-4" />
                  <span className="caption">
                    {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <DollarSign className="h-4 w-4" />
                  <span className="caption">
                    Total spent: {trip.currency} {getTripExpenseTotal(trip.tripId).toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}