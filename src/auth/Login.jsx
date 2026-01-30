// pages/Login.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already logged in
  React.useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      try {
        const userData = JSON.parse(user)
        if (userData.isAuthenticated) {
          navigate('/', { replace: true })
        }
      } catch {
        localStorage.removeItem('user')
      }
    }
  }, [navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simple validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    // Simulate API call
    setTimeout(() => {
      // Demo credentials
      const demoUser = {
        email: 'admin@example.com',
        password: 'admin123',
        name: 'Alex Johnson',
        role: 'Administrator'
      }

      if (formData.email === demoUser.email && formData.password === demoUser.password) {
        // Create user data
        const userData = {
          email: demoUser.email,
          name: demoUser.name,
          role: demoUser.role,
          isAuthenticated: true,
          token: 'demo_token_' + Date.now()
        }

        // Save to localStorage
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('loginTime', Date.now().toString())

        // Redirect to dashboard
        navigate('/', { replace: true })
      } else {
        // Check stored users
        const storedUsers = JSON.parse(localStorage.getItem('users')) || []
        const user = storedUsers.find(
          u => u.email === formData.email && u.password === formData.password
        )

        if (user) {
          const userData = {
            email: user.email,
            name: user.name,
            role: user.role || 'User',
            isAuthenticated: true,
            token: 'user_token_' + Date.now()
          }

          localStorage.setItem('user', JSON.stringify(userData))
          localStorage.setItem('loginTime', Date.now().toString())
          navigate('/', { replace: true })
        } else {
          setError('Invalid email or password')
          setLoading(false)
        }
      }
    }, 800)
  }

  const createTestAccount = () => {
    const users = JSON.parse(localStorage.getItem('users')) || []
    const testUser = {
      email: 'test@example.com',
      password: 'test123',
      name: 'Test User',
      role: 'User'
    }
    
    // Check if test user already exists
    if (!users.some(u => u.email === testUser.email)) {
      users.push(testUser)
      localStorage.setItem('users', JSON.stringify(users))
    }
    
    setFormData({
      email: 'test@example.com',
      password: 'test123'
    })
    
    alert('Test account created! Email: test@example.com, Password: test123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-[1000px] min-h-[520px] bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col lg:flex-row overflow-hidden">

        {/* LEFT PANEL */}
        <div className="lg:w-1/2 relative bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 lg:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">Welcome Back</h1>
            <h2 className="text-lg lg:text-xl font-semibold mb-6">Admin Dashboard</h2>
            <p className="text-sm lg:text-base opacity-90 leading-relaxed">
              Sign in to access your dashboard and manage users, view analytics, 
              and handle business operations efficiently.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm">User management and access control</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm">Real-time analytics and reporting</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm">Secure and encrypted data handling</span>
            </div>
          </div>

          {/* Decorative circles */}
          <div className="absolute w-32 h-32 bg-blue-500/30 rounded-full bottom-6 left-6 hidden lg:block"></div>
          <div className="absolute w-20 h-20 bg-blue-400/30 rounded-full bottom-28 left-36 hidden lg:block"></div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:w-1/2 p-8 lg:p-10 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-1">Sign In</h2>
              <p className="text-slate-600 text-sm">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                  {error}
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded text-sm">
                <p className="font-medium mb-1">Demo Credentials:</p>
                <p>Email: admin@example.com</p>
                <p>Password: admin123</p>
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  required
                  disabled={loading}
                />
              </div>

              {/* Password */}
              <div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  required
                  disabled={loading}
                />
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input 
                    type="checkbox" 
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-medium text-white ${
                  loading
                    ? 'bg-blue-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <div className="mt-6">
              <button
                type="button"
                onClick={createTestAccount}
                className="w-full py-3 rounded-lg font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 border border-blue-200 transition-colors"
              >
                Create Test Account
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-center text-sm text-slate-500">
                © {new Date().getFullYear()} Admin Panel. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login