import React from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, BarChart3, Users, DollarSign } from 'lucide-react'
import Card, { CardContent } from '../components/Card'
import Button from '../components/Button'

export default function HomePage() {
  const features = [
    {
      icon: DollarSign,
      title: "Trip Budget Creator",
      description: "Create detailed budgets for your trips by defining categories and allocating estimated costs."
    },
    {
      icon: BarChart3,
      title: "Real-time Expense Tracker",
      description: "Log expenses as they occur during your trip with instant budget comparisons."
    },
    {
      icon: BarChart3,
      title: "Budget vs. Actual Analysis",
      description: "Compare planned budget with actual expenses and get insights on your spending patterns."
    },
    {
      icon: Users,
      title: "Shared Expense Manager",
      description: "Easily split shared costs with travel companions and track who owes what."
    }
  ]

  return (
    <div className="space-y-xl">
      {/* Hero Section */}
      <div className="text-center space-y-lg">
        <h1 className="display text-text-primary">
          Effortlessly budget, track, and split your travel expenses
        </h1>
        <p className="subheading text-text-secondary max-w-2xl mx-auto">
          Plan your trip budgets, track expenses in real-time, and split costs with companions. 
          Make your travels stress-free and organized.
        </p>
        <div className="flex flex-col sm:flex-row gap-md justify-center items-center">
          <Link to="/trips/new">
            <Button size="lg" className="w-full sm:w-auto">
              <PlusCircle className="w-5 h-5 mr-2" />
              Create Your First Trip
            </Button>
          </Link>
          <Link to="/trips">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              View Existing Trips
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 gap-lg">
        {features.map((feature, index) => (
          <Card key={index} variant="elevated" className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="space-y-md">
              <div className="flex items-center space-x-md">
                <feature.icon className="h-8 w-8 text-primary" />
                <h3 className="subheading text-text-primary">{feature.title}</h3>
              </div>
              <p className="body text-text-secondary">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <Card variant="elevated" className="bg-gradient-to-r from-primary to-blue-600 text-white">
        <CardContent className="text-center space-y-md">
          <h2 className="heading text-white">Ready to organize your next trip?</h2>
          <p className="body text-blue-100">
            Join thousands of travelers who trust TripSplitter to manage their expenses.
          </p>
          <Link to="/trips/new">
            <Button variant="secondary" size="lg">
              Get Started Now
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}