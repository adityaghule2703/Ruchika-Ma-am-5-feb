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

   
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

   
    setTimeout(() => {
    
      const demoUser = {
        email: 'admin@example.com',
        password: 'admin123',
        name: 'Alex Johnson',
        role: 'Administrator'
      }

      if (formData.email === demoUser.email && formData.password === demoUser.password) {
     
        const userData = {
          email: demoUser.email,
          name: demoUser.name,
          role: demoUser.role,
          isAuthenticated: true,
          token: 'demo_token_' + Date.now()
        }

    
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('loginTime', Date.now().toString())

       
        navigate('/', { replace: true })
      } else {
     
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4 relative overflow-hidden">
      {/* Sharp Circles at Corners */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top Left - Large Blue Circle */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100 rounded-full border-4 border-blue-200/30"></div>
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-200/40 rounded-full border-4 border-blue-300/20"></div>
        
        {/* Top Right - Medium Purple Circle */}
        <div className="absolute -top-28 -right-28 w-80 h-80 bg-purple-100 rounded-full border-4 border-purple-200/30"></div>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-200/40 rounded-full border-4 border-purple-300/20"></div>
        
        {/* Bottom Left - Medium Cyan Circle */}
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-100 rounded-full border-4 border-cyan-200/30"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-200/40 rounded-full border-4 border-cyan-300/20"></div>
        
        {/* Bottom Right - Large Indigo Circle */}
        <div className="absolute -bottom-36 -right-36 w-96 h-96 bg-indigo-100 rounded-full border-4 border-indigo-200/30"></div>
        <div className="absolute -bottom-28 -right-28 w-80 h-80 bg-indigo-200/40 rounded-full border-4 border-indigo-300/20"></div>
        
        {/* Center Right - Small Circle */}
        <div className="absolute top-1/3 -right-16 w-56 h-56 bg-blue-50 rounded-full border-4 border-blue-100/30"></div>
        
        {/* Center Left - Small Circle */}
        <div className="absolute bottom-1/3 -left-16 w-56 h-56 bg-indigo-50 rounded-full border-4 border-indigo-100/30"></div>
        
        {/* Center Top - Tiny Circle */}
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-purple-50 rounded-full border-4 border-purple-100/30"></div>
        
        {/* Center Bottom - Tiny Circle */}
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-cyan-50 rounded-full border-4 border-cyan-100/30"></div>
      </div>

      <div className="w-full max-w-[1000px] min-h-[520px] bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col lg:flex-row overflow-hidden relative z-10">

       
        <div className="lg:w-1/2 relative bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 lg:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">Welcome Back</h1>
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

          {/* Sharp circles inside blue panel */}
          <div className="absolute w-32 h-32 bg-blue-500/20 rounded-full border-2 border-blue-400/30 bottom-6 left-6 hidden lg:block"></div>
          <div className="absolute w-20 h-20 bg-blue-400/20 rounded-full border-2 border-blue-300/30 bottom-28 left-36 hidden lg:block"></div>
        </div>

    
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

              {/* Email Input */}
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

              {/* Password Input */}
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

              {/* Remember me & Forgot Password */}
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

              {/* Submit Button */}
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