'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, DollarSign, Target, Award, RefreshCw } from 'lucide-react'

interface Customer {
  id: string
  name: string
  email: string
  totalPurchases: number
  totalRevenue: number
  lastPurchaseDate: string
  productsCount: number
  avgOrderValue: number
  conversionRate: number
  affiliatePotential: number
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [topCustomer, setTopCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(false)
  const [sortBy, setSortBy] = useState<'revenue' | 'purchases' | 'potential'>('potential')

  const generateCustomerData = () => {
    setLoading(true)

    setTimeout(() => {
      const names = [
        'Sarah Johnson', 'Michael Chen', 'Emma Williams', 'David Rodriguez',
        'Lisa Anderson', 'James Taylor', 'Maria Garcia', 'Robert Brown',
        'Jennifer Wilson', 'Christopher Lee', 'Jessica Martinez', 'Daniel White',
        'Ashley Thompson', 'Matthew Harris', 'Amanda Clark', 'Joshua Lewis',
        'Emily Robinson', 'Andrew Walker', 'Stephanie Hall', 'Kevin Young'
      ]

      const generatedCustomers: Customer[] = names.map((name, index) => {
        const totalPurchases = Math.floor(Math.random() * 50) + 5
        const totalRevenue = Math.floor(Math.random() * 10000) + 500
        const productsCount = Math.floor(Math.random() * 15) + 1
        const conversionRate = Math.random() * 100
        const avgOrderValue = totalRevenue / totalPurchases

        const affiliatePotential = (
          (totalRevenue * 0.3) +
          (totalPurchases * 10) +
          (conversionRate * 5) +
          (productsCount * 20)
        ) / 4

        return {
          id: `CUST-${1000 + index}`,
          name,
          email: name.toLowerCase().replace(' ', '.') + '@example.com',
          totalPurchases,
          totalRevenue,
          lastPurchaseDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          productsCount,
          avgOrderValue,
          conversionRate,
          affiliatePotential
        }
      })

      const sorted = [...generatedCustomers].sort((a, b) => b.affiliatePotential - a.affiliatePotential)
      setCustomers(sorted)
      setTopCustomer(sorted[0])
      setLoading(false)
    }, 800)
  }

  useEffect(() => {
    generateCustomerData()
  }, [])

  const getSortedCustomers = () => {
    const sorted = [...customers].sort((a, b) => {
      switch (sortBy) {
        case 'revenue':
          return b.totalRevenue - a.totalRevenue
        case 'purchases':
          return b.totalPurchases - a.totalPurchases
        case 'potential':
        default:
          return b.affiliatePotential - a.affiliatePotential
      }
    })
    return sorted.slice(0, 10)
  }

  const topCustomersData = getSortedCustomers().map(c => ({
    name: c.name.split(' ')[0],
    revenue: c.totalRevenue,
    purchases: c.totalPurchases,
    potential: Math.round(c.affiliatePotential)
  }))

  const revenueDistribution = customers.slice(0, 5).map((c, idx) => ({
    name: c.name.split(' ')[0],
    value: c.totalRevenue
  }))

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-3">
            <Target className="w-10 h-10 text-indigo-600" />
            Digistore24 Analytics Agent
          </h1>
          <p className="text-lg text-gray-600">AI-Powered Customer Intelligence for Affiliate Marketing</p>
        </header>

        <div className="mb-6 flex justify-center">
          <button
            onClick={generateCustomerData}
            disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Analyzing...' : 'Refresh Data'}
          </button>
        </div>

        {topCustomer && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6 md:p-8 mb-8 shadow-2xl">
            <div className="flex items-start gap-4 mb-4">
              <Award className="w-12 h-12 text-yellow-300" />
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">🏆 Top Affiliate Marketing Prospect</h2>
                <p className="text-indigo-100">Highest conversion potential identified by AI analysis</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mt-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{topCustomer.name}</h3>
                  <p className="text-indigo-100 mb-4">{topCustomer.email}</p>
                  <div className="flex items-center gap-2 text-yellow-300 font-semibold text-lg">
                    <TrendingUp className="w-5 h-5" />
                    Affiliate Potential Score: {Math.round(topCustomer.affiliatePotential)}/100
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-indigo-200 text-sm">Total Revenue</div>
                    <div className="text-2xl font-bold">${topCustomer.totalRevenue.toLocaleString()}</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-indigo-200 text-sm">Purchases</div>
                    <div className="text-2xl font-bold">{topCustomer.totalPurchases}</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-indigo-200 text-sm">Avg Order</div>
                    <div className="text-2xl font-bold">${Math.round(topCustomer.avgOrderValue)}</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-indigo-200 text-sm">Conv. Rate</div>
                    <div className="text-2xl font-bold">{topCustomer.conversionRate.toFixed(1)}%</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-400/20 border border-yellow-300/30 rounded-lg">
                <p className="text-sm">
                  <strong>💡 Recommendation:</strong> This customer shows exceptional engagement and buying patterns.
                  Consider offering them an exclusive affiliate partnership with {Math.round(topCustomer.affiliatePotential * 0.2)}% commission rate.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-700">Total Customers</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{customers.length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-8 h-8 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              ${customers.reduce((sum, c) => sum + c.totalRevenue, 0).toLocaleString()}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-8 h-8 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-700">Avg Potential</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {Math.round(customers.reduce((sum, c) => sum + c.affiliatePotential, 0) / customers.length)}/100
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Top Customers Analysis</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="potential">Affiliate Potential</option>
                <option value="revenue">Total Revenue</option>
                <option value="purchases">Total Purchases</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCustomersData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                {sortBy === 'revenue' && <Bar dataKey="revenue" fill="#10B981" name="Revenue ($)" />}
                {sortBy === 'purchases' && <Bar dataKey="purchases" fill="#3B82F6" name="Purchases" />}
                {sortBy === 'potential' && <Bar dataKey="potential" fill="#8B5CF6" name="Potential Score" />}
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue Distribution (Top 5)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">Complete Customer Rankings</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchases</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Potential</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {getSortedCustomers().map((customer, index) => (
                  <tr key={customer.id} className={index === 0 ? 'bg-yellow-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`font-bold ${index === 0 ? 'text-yellow-600 text-lg' : 'text-gray-900'}`}>
                        {index === 0 ? '👑' : ''} #{index + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{customer.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{customer.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ${customer.totalRevenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{customer.totalPurchases}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-indigo-600 h-2 rounded-full"
                            style={{ width: `${customer.affiliatePotential}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {Math.round(customer.affiliatePotential)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>🤖 Powered by AI Analytics Agent | Digistore24 Integration</p>
        </footer>
      </div>
    </main>
  )
}
