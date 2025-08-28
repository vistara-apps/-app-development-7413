import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from './Card'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658']

export default function AnalysisView({ trip }) {
  const { state } = useApp()
  
  const tripExpenses = state.expenses.filter(e => e.tripId === trip.tripId)
  const tripBudgetItems = state.budgetItems.filter(b => b.tripId === trip.tripId)

  // Calculate spending by category
  const categorySpending = {}
  tripExpenses.forEach(expense => {
    categorySpending[expense.category] = (categorySpending[expense.category] || 0) + expense.amount
  })

  // Create budget vs actual data
  const budgetVsActual = tripBudgetItems.map(budgetItem => ({
    category: budgetItem.categoryName,
    budget: budgetItem.estimatedCost,
    actual: categorySpending[budgetItem.categoryName] || 0,
    difference: (categorySpending[budgetItem.categoryName] || 0) - budgetItem.estimatedCost
  }))

  // Create pie chart data for category distribution
  const pieData = Object.entries(categorySpending).map(([category, amount]) => ({
    name: category,
    value: amount
  }))

  const totalBudget = tripBudgetItems.reduce((sum, item) => sum + item.estimatedCost, 0)
  const totalSpent = tripExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const remainingBudget = totalBudget - totalSpent

  if (tripExpenses.length === 0) {
    return (
      <Card>
        <CardContent className="text-center space-y-md py-xl">
          <h3 className="subheading text-text-primary">No expenses to analyze</h3>
          <p className="body text-text-secondary">
            Add some expenses to see detailed spending analysis and budget comparisons.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-lg">
      <h2 className="subheading text-text-primary">Spending Analysis</h2>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-lg">
        <Card>
          <CardContent className="text-center space-y-2">
            <h3 className="caption text-text-secondary">Total Budget</h3>
            <p className="subheading text-text-primary">
              {trip.currency} {totalBudget.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center space-y-2">
            <h3 className="caption text-text-secondary">Total Spent</h3>
            <p className="subheading text-text-primary">
              {trip.currency} {totalSpent.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center space-y-2">
            <h3 className="caption text-text-secondary">Remaining</h3>
            <p className={`subheading ${remainingBudget >= 0 ? 'text-accent' : 'text-red-500'}`}>
              {trip.currency} {remainingBudget.toFixed(2)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget vs Actual Chart */}
      {budgetVsActual.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="subheading text-text-primary">Budget vs Actual Spending</h3>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetVsActual}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="category" 
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    fontSize={12}
                  />
                  <YAxis fontSize={12} />
                  <Tooltip 
                    formatter={(value, name) => [`${trip.currency} ${value.toFixed(2)}`, name]}
                  />
                  <Bar dataKey="budget" fill="#3b82f6" name="Budget" />
                  <Bar dataKey="actual" fill="#10b981" name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Spending Distribution */}
      {pieData.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="subheading text-text-primary">Spending Distribution</h3>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${trip.currency} ${value.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <h3 className="subheading text-text-primary">Category Breakdown</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-md">
            {budgetVsActual.map((item, index) => (
              <div key={item.category} className="flex items-center justify-between p-md bg-gray-50 rounded-lg">
                <span className="body text-text-primary">{item.category}</span>
                <div className="text-right">
                  <div className="body text-text-primary">
                    {trip.currency} {item.actual.toFixed(2)} / {trip.currency} {item.budget.toFixed(2)}
                  </div>
                  <div className={`caption ${item.difference > 0 ? 'text-red-500' : 'text-accent'}`}>
                    {item.difference > 0 ? '+' : ''}{trip.currency} {item.difference.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}