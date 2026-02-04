import React, { useState } from 'react'
import LineChart from '../components/LineChart'
import BarChart from '../components/BarChart'
import DoughnutChart from '../components/DoughnutChart'

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('Last 30 days')

  const stats = [
    { 
      label: "Total Revenue", 
      value: "$42,580", 
      change: "+12.5%", 
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ), 
      color: "from-blue-600 to-sky-600",
      trend: "up"
    },
    { 
      label: "Total Users", 
      value: "3,847", 
      change: "+8.2%", 
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13 0H11" />
        </svg>
      ), 
      color: "from-sky-500 to-blue-500",
      trend: "up"
    },
    { 
      label: "New Orders", 
      value: "1,854", 
      change: "+23.1%", 
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ), 
      color: "from-blue-500 to-sky-400",
      trend: "up"
    },
    { 
      label: "Growth Rate", 
      value: "42.7%", 
      change: "+5.4%", 
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ), 
      color: "from-sky-600 to-blue-400",
      trend: "up"
    },
  ];

  const topProducts = [
    { name: "Product A", sales: 245, revenue: "$12,450" },
    { name: "Product B", sales: 189, revenue: "$9,850" },
    { name: "Product C", sales: 156, revenue: "$7,890" },
    { name: "Product D", sales: 132, revenue: "$6,540" },
    { name: "Product E", sales: 98, revenue: "$4,920" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-600">Welcome back! Here's what's happening with your business today.</p>
        </div>
        {/* <div className="flex items-center gap-3">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
        </div> */}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-600">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${
                    stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.trend === 'up' ? (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    )}
                    {stat.change}
                  </span>
                  <span className="text-xs text-slate-500">from last month</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">Revenue Trends</h3>
              <p className="text-sm text-slate-600 mt-1">Performance over time</p>
            </div>
          </div>
          <div className="h-80">
            <LineChart />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">Top Products</h3>
              <p className="text-sm text-slate-600 mt-1">Sales performance</p>
            </div>
          </div>
          <div className="h-80">
            <BarChart />
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      {/* <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">Product Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left p-4 text-sm font-medium text-slate-700">Product</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Sales</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Revenue</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Growth</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-gradient-to-r from-blue-500 to-sky-500 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">{product.name.charAt(0)}</span>
                      </div>
                      <span className="text-slate-800 font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-slate-700 font-medium">{product.sales}</span>
                    <span className="text-slate-500 text-sm ml-1">units</span>
                  </td>
                  <td className="p-4 font-medium text-slate-800">{product.revenue}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
                      index < 2 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {index < 2 ? (
                        <>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +{index === 0 ? '24' : '18'}%
                        </>
                      ) : (
                        <>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +{index === 2 ? '12' : index === 3 ? '8' : '5'}%
                        </>
                      )}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      index < 3 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {index < 3 ? 'In Stock' : 'Low Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div> */}
    </div>
  )
}

export default Dashboard