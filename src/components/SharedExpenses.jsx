import React from 'react'
import { Users, DollarSign } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from './Card'

export default function SharedExpenses({ trip }) {
  const { state } = useApp()
  
  const sharedExpenses = state.expenses.filter(e => 
    e.tripId === trip.tripId && e.isShared
  )

  const totalSharedAmount = sharedExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  if (sharedExpenses.length === 0) {
    return (
      <Card>
        <CardContent className="text-center space-y-md py-xl">
          <Users className="h-16 w-16 text-text-secondary mx-auto" />
          <h3 className="subheading text-text-primary">No shared expenses yet</h3>
          <p className="body text-text-secondary">
            Mark expenses as shared when adding them to track group spending.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="subheading text-text-primary">Shared Expenses</h2>
        <div className="flex items-center space-x-2 text-text-secondary">
          <DollarSign className="h-5 w-5" />
          <span className="body">Total: {trip.currency} {totalSharedAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-md">
        {sharedExpenses.map((expense) => (
          <Card key={expense.expenseId}>
            <CardContent className="space-y-md">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="body font-medium text-text-primary">
                    {expense.description}
                  </h3>
                  <p className="caption text-text-secondary">{expense.category}</p>
                  <p className="caption text-text-secondary">
                    Paid by: {state.user.name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="subheading text-text-primary">
                    {trip.currency} {expense.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card variant="elevated" className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
        <CardContent>
          <div className="text-center space-y-md">
            <h3 className="subheading text-white">Settlement Summary</h3>
            <p className="body text-purple-100">
              Feature coming soon: Automatic calculation of who owes whom
            </p>
            <p className="caption text-purple-200">
              We'll add the ability to invite companions and automatically split expenses
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}