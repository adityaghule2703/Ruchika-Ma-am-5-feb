import React, { useState, useEffect } from 'react'

const Vendors = () => {
  const [vendors, setVendors] = useState([])
  const [categories, setCategories] = useState([]) // Categories from Categories page
  const [showModal, setShowModal] = useState(false)
  const [editingVendor, setEditingVendor] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    category: '',
    status: 'Active',
    company: '',
    address: '',
    rating: '5'
  })

  // Default vendor categories (fallback)
  const defaultCategories = [
    'Electrician',
    'Plumber',
    'Carpenter',
    'Painter',
    'Cleaner',
    'Gardener',
    'AC Repair',
    'Appliance Repair',
    'Mason',
    'Pest Control',
    'Security Services',
    'Catering',
    'Transport',
    'IT Services',
    'Construction'
  ]

  // Initialize vendors from localStorage
  useEffect(() => {
    const storedVendors = localStorage.getItem('vendorList')
    if (storedVendors) {
      setVendors(JSON.parse(storedVendors))
    } else {
      // Initial sample data with Indian names
      const initialVendors = [
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh.electric@gmail.com', mobile: '+91 9876543210', category: 'Electrician', status: 'Active', company: 'Rajesh Electrical Works', address: '45, MG Road, Bengaluru, Karnataka', rating: '4.5' },
        { id: 2, name: 'Suresh Patel', email: 'suresh.plumbing@yahoo.com', mobile: '+91 9876543211', category: 'Plumber', status: 'Active', company: 'Suresh Plumbing Services', address: '78, Church Street, Mumbai, Maharashtra', rating: '4.8' },
        { id: 3, name: 'Priya Sharma', email: 'priya.painters@gmail.com', mobile: '+91 9876543212', category: 'Painter', status: 'Active', company: 'Priya Painting Co.', address: '12, Connaught Place, Delhi', rating: '4.3' },
        { id: 4, name: 'Anita Devi', email: 'anita.cleaners@gmail.com', mobile: '+91 9876543213', category: 'Cleaner', status: 'Inactive', company: 'Anita Cleaning Services', address: '23, Park Street, Kolkata, West Bengal', rating: '4.7' },
        { id: 5, name: 'Arun Singh', email: 'arun.gardens@gmail.com', mobile: '+91 9876543214', category: 'Gardener', status: 'Active', company: 'Arun Garden Services', address: '56, Jubilee Hills, Hyderabad, Telangana', rating: '4.9' },
      ]
      setVendors(initialVendors)
      localStorage.setItem('vendorList', JSON.stringify(initialVendors))
    }
  }, [])

  // Load categories from Categories page localStorage
  useEffect(() => {
    const loadCategories = () => {
      const storedCategories = localStorage.getItem('categoryList')
      if (storedCategories) {
        const parsedCategories = JSON.parse(storedCategories)
        // Filter only active categories
        const activeCategories = parsedCategories
          .filter(cat => cat.status === 'Active')
          .map(cat => cat.name)
        
        if (activeCategories.length > 0) {
          setCategories(activeCategories)
          // Set default category to first active category
          if (!formData.category) {
            setFormData(prev => ({ ...prev, category: activeCategories[0] }))
          }
        } else {
          // If no active categories in storage, use defaults
          setCategories(defaultCategories)
          if (!formData.category) {
            setFormData(prev => ({ ...prev, category: defaultCategories[0] }))
          }
        }
      } else {
        // If no categories in storage, use defaults
        setCategories(defaultCategories)
        if (!formData.category) {
          setFormData(prev => ({ ...prev, category: defaultCategories[0] }))
        }
      }
    }

    loadCategories()
    
    // Listen for storage changes to update categories in real-time
    const handleStorageChange = (e) => {
      if (e.key === 'categoryList') {
        loadCategories()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  // Save vendors to localStorage when they change
  useEffect(() => {
    if (vendors.length > 0) {
      localStorage.setItem('vendorList', JSON.stringify(vendors))
    }
  }, [vendors])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingVendor) {
      // Update existing vendor
      const updatedVendors = vendors.map(vendor => 
        vendor.id === editingVendor.id 
          ? { ...vendor, ...formData }
          : vendor
      )
      setVendors(updatedVendors)
    } else {
      // Add new vendor with Indian name examples
      const indianNames = [
        'Amit Sharma', 'Deepak Verma', 'Kavita Singh', 'Rahul Mehta', 'Neha Patel',
        'Sanjay Kumar', 'Pooja Yadav', 'Manoj Tiwari', 'Anjali Desai', 'Ravi Shankar'
      ]
      const randomName = indianNames[Math.floor(Math.random() * indianNames.length)]
      
      const newVendor = {
        id: vendors.length > 0 ? Math.max(...vendors.map(v => v.id)) + 1 : 1,
        ...formData,
        name: formData.name || randomName
      }
      setVendors([...vendors, newVendor])
    }
    
    handleCloseModal()
  }

  const handleEdit = (vendor) => {
    setEditingVendor(vendor)
    setFormData({
      name: vendor.name,
      email: vendor.email,
      mobile: vendor.mobile,
      category: vendor.category,
      status: vendor.status,
      company: vendor.company,
      address: vendor.address,
      rating: vendor.rating
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      const updatedVendors = vendors.filter(vendor => vendor.id !== id)
      setVendors(updatedVendors)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingVendor(null)
    // Reset to first category from loaded categories
    const firstCategory = categories.length > 0 ? categories[0] : defaultCategories[0]
    setFormData({
      name: '',
      email: '',
      mobile: '',
      category: firstCategory,
      status: 'Active',
      company: '',
      address: '',
      rating: '5'
    })
  }

  const handleStatusToggle = (id) => {
    const updatedVendors = vendors.map(vendor => 
      vendor.id === id 
        ? { ...vendor, status: vendor.status === 'Active' ? 'Inactive' : 'Active' }
        : vendor
    )
    setVendors(updatedVendors)
  }

  // Filter vendors by category for stats
  const getVendorCountByCategory = (category) => {
    return vendors.filter(v => v.category === category).length
  }

  // Get active categories count
  const activeCategoriesCount = categories.length

  // Get most popular category
  const getMostPopularCategory = () => {
    if (vendors.length === 0) return '-'
    
    const categoryCounts = vendors.reduce((acc, vendor) => {
      acc[vendor.category] = (acc[vendor.category] || 0) + 1
      return acc
    }, {})
    
    const mostPopular = Object.keys(categoryCounts).reduce((a, b) => 
      categoryCounts[a] > categoryCounts[b] ? a : b
    )
    
    return mostPopular
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Vendor Management</h1>
          <p className="text-slate-600">Manage your service providers and vendors</p>
          {/* <p className="text-sm text-slate-500 mt-1">
            Available categories from Categories page: {activeCategoriesCount} active categories
          </p> */}
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Vendor
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Total Vendors</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{vendors.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Active Vendors</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">
                {vendors.filter(v => v.status === 'Active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Categories Used</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">
                {activeCategoriesCount}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Most popular: {getMostPopularCategory()}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Avg. Rating</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">
                {vendors.length > 0 
                  ? (vendors.reduce((sum, v) => sum + parseFloat(v.rating), 0) / vendors.length).toFixed(1)
                  : '0.0'
                } ★
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Category Quick Stats */}
    

      {/* Vendors Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-semibold text-slate-800">All Vendors</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search vendors..."
                className="pl-10 pr-3 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
           
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left p-4 text-sm font-medium text-slate-700">Sr. No</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Vendor Name</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Contact</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Category</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Rating</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Status</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor, index) => (
                <tr key={vendor.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-600">{index + 1}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-medium">
                        {vendor.name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-slate-800 font-medium block">{vendor.name}</span>
                        <span className="text-slate-500 text-sm">{vendor.company}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="text-slate-800 font-medium">{vendor.email}</div>
                      <div className="text-slate-600 text-sm">{vendor.mobile}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      vendor.category === 'Electrician' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : vendor.category === 'Plumber'
                        ? 'bg-blue-100 text-blue-700'
                        : vendor.category === 'Cleaner'
                        ? 'bg-green-100 text-green-700'
                        : vendor.category === 'Catering'
                        ? 'bg-pink-100 text-pink-700'
                        : vendor.category === 'IT Services'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      {vendor.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-800 font-medium">{vendor.rating}</span>
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleStatusToggle(vendor.id)}
                      className={`px-2 py-1 rounded-full text-xs font-medium cursor-pointer flex items-center gap-1 ${
                        vendor.status === 'Active' 
                          ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      {vendor.status === 'Active' ? (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      {vendor.status}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(vendor)}
                        className="p-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(vendor.id)}
                        className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-5 py-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Showing {vendors.length} of {vendors.length} vendors
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-slate-300 rounded text-sm hover:bg-slate-50 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              1
            </button>
            <button className="px-3 py-1 border border-slate-300 rounded text-sm hover:bg-slate-50 flex items-center gap-1">
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Vendor Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg w-full max-w-lg">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">
                {editingVendor ? 'Edit Vendor' : 'Add New Vendor'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Vendor Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter vendor name (e.g., Rajesh Kumar)"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter company name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+91 9876543210"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 mt-1">
                    {categories.length > 0 ? 
                      `${categories.length} active categories loaded from Categories page` : 
                      'Using default categories. Add categories from Categories page first.'
                    }
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Rating
                  </label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="5">5 ★</option>
                    <option value="4.5">4.5 ★</option>
                    <option value="4">4 ★</option>
                    <option value="3.5">3.5 ★</option>
                    <option value="3">3 ★</option>
                    <option value="2.5">2.5 ★</option>
                    <option value="2">2 ★</option>
                    <option value="1.5">1.5 ★</option>
                    <option value="1">1 ★</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full address with city and state"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  {editingVendor ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Update Vendor
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Vendor
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Vendors