import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'user@example.com',
    name: 'John Doe',
    currencyPreference: 'USD'
  },
  trips: [],
  currentTrip: null,
  expenses: [],
  budgetItems: []
}

function appReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        ...state,
        trips: action.payload.trips || [],
        expenses: action.payload.expenses || [],
        budgetItems: action.payload.budgetItems || []
      }

    case 'ADD_TRIP':
      const newTrip = {
        ...action.payload,
        tripId: `trip-${Date.now()}`,
        userId: state.user.userId
      }
      const updatedTrips = [...state.trips, newTrip]
      localStorage.setItem('tripSplitterTrips', JSON.stringify(updatedTrips))
      return {
        ...state,
        trips: updatedTrips
      }

    case 'SET_CURRENT_TRIP':
      return {
        ...state,
        currentTrip: action.payload
      }

    case 'ADD_BUDGET_ITEM':
      const newBudgetItem = {
        ...action.payload,
        budgetItemId: `budget-${Date.now()}`
      }
      const updatedBudgetItems = [...state.budgetItems, newBudgetItem]
      localStorage.setItem('tripSplitterBudgetItems', JSON.stringify(updatedBudgetItems))
      return {
        ...state,
        budgetItems: updatedBudgetItems
      }

    case 'ADD_EXPENSE':
      const newExpense = {
        ...action.payload,
        expenseId: `expense-${Date.now()}`,
        paidByUserId: state.user.userId,
        date: action.payload.date || new Date().toISOString()
      }
      const updatedExpenses = [...state.expenses, newExpense]
      localStorage.setItem('tripSplitterExpenses', JSON.stringify(updatedExpenses))
      return {
        ...state,
        expenses: updatedExpenses
      }

    case 'UPDATE_EXPENSE':
      const expenseIndex = state.expenses.findIndex(exp => exp.expenseId === action.payload.expenseId)
      if (expenseIndex === -1) return state
      
      const updatedExpensesList = [...state.expenses]
      updatedExpensesList[expenseIndex] = { ...updatedExpensesList[expenseIndex], ...action.payload }
      localStorage.setItem('tripSplitterExpenses', JSON.stringify(updatedExpensesList))
      return {
        ...state,
        expenses: updatedExpensesList
      }

    case 'DELETE_EXPENSE':
      const filteredExpenses = state.expenses.filter(exp => exp.expenseId !== action.payload)
      localStorage.setItem('tripSplitterExpenses', JSON.stringify(filteredExpenses))
      return {
        ...state,
        expenses: filteredExpenses
      }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Load data from localStorage
    const trips = JSON.parse(localStorage.getItem('tripSplitterTrips') || '[]')
    const expenses = JSON.parse(localStorage.getItem('tripSplitterExpenses') || '[]')
    const budgetItems = JSON.parse(localStorage.getItem('tripSplitterBudgetItems') || '[]')
    
    dispatch({
      type: 'LOAD_DATA',
      payload: { trips, expenses, budgetItems }
    })
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}