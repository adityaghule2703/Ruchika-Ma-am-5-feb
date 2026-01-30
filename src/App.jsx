// App.jsx
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Login from './auth/Login'

// Simple Private Route component
const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem('user')
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  try {
    const userData = JSON.parse(user)
    if (!userData.isAuthenticated) {
      localStorage.removeItem('user')
      return <Navigate to="/login" replace />
    }
  } catch (error) {
    localStorage.removeItem('user')
    return <Navigate to="/login" replace />
  }
  
  return children
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route path="/" element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          {/* Add more protected routes here */}
        </Route>
        
        {/* Catch all route - redirect to home or login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App