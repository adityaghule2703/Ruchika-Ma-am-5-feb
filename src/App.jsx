
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Login from './auth/Login'
import Vendors from './pages/Vendors'
import Categories from './pages/Categories'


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
       
        <Route path="/login" element={<Login />} />
        
       
        <Route path="/" element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/categories" element={<Categories />} />
        
        </Route>
        
       
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App