import { useState } from 'react';
import Layout from '../Layout';
import { TrendingUp, BarChart3, PieChart, Users } from 'lucide-react';

function CommercialDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'analytics', label: 'Analytics', icon: 'TrendingUp' },
    { id: 'performance', label: 'Store Performance', icon: 'Building2' },
    { id: 'reports', label: 'Business Reports', icon: 'FileText' }
  ];

  const storePerformance = [
    { id: 1, name: 'Store A', revenue: 85420, orders: 145, growth: '+18%', rating: 4.5 },
    { id: 2, name: 'Store B', revenue: 62890, orders: 98, growth: '+12%', rating: 4.2 },
    { id: 3, name: 'Store C', revenue: 71250, orders: 122, growth: '+22%', rating: 4.7 },
    { id: 4, name: 'Store D', revenue: 45680, orders: 76, growth: '+8%', rating: 4.0 }
  ];

  const factoryPerformance = [
    { id: 1, name: 'Factory A', processed: 580, efficiency: 92, onTime: 95 },
    { id: 2, name: 'Factory B', processed: 420, efficiency: 88, onTime: 90 },
    { id: 3, name: 'Factory C', processed: 350, efficiency: 85, onTime: 88 }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold">₹2,65,240</p>
                <p className="text-xs mt-2 opacity-75">+15% from last month</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Users size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Customers</p>
                <p className="text-3xl font-bold">1,248</p>
                <p className="text-xs mt-2 opacity-75">+12% growth</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <BarChart3 size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Orders</p>
                <p className="text-3xl font-bold">441</p>
                <p className="text-xs mt-2 opacity-75">This month</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <PieChart size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Avg Order Value</p>
                <p className="text-3xl font-bold">₹601</p>
                <p className="text-xs mt-2 opacity-75">+8% increase</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Top Performing Stores</h3>
                <div className="space-y-4">
                  {storePerformance.slice(0, 3).map((store, index) => (
                    <div key={store.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                          index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                        } text-white font-bold`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{store.name}</p>
                          <p className="text-sm text-gray-600">{store.orders} orders</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{store.revenue.toLocaleString()}</p>
                        <p className="text-sm text-green-600">{store.growth}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Growth</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Customer Growth</span>
                      <span className="text-sm font-semibold text-green-600">+12%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Revenue Growth</span>
                      <span className="text-sm font-semibold text-green-600">+15%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Order Volume</span>
                      <span className="text-sm font-semibold text-green-600">+18%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Business Analytics</h2>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Customer Retention</h3>
                <p className="text-3xl font-bold text-[#4EB5BE]">87%</p>
                <p className="text-sm text-green-600 mt-2">+5% from last month</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Avg Processing Time</h3>
                <p className="text-3xl font-bold text-[#4EB5BE]">24hrs</p>
                <p className="text-sm text-green-600 mt-2">-3hrs improvement</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Customer Satisfaction</h3>
                <p className="text-3xl font-bold text-[#4EB5BE]">4.5/5</p>
                <p className="text-sm text-green-600 mt-2">+0.3 improvement</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue by Payment Type</h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Cash</p>
                  <p className="text-3xl font-bold text-green-600">₹1,72,406</p>
                  <p className="text-sm text-gray-600 mt-1">65%</p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Online</p>
                  <p className="text-3xl font-bold text-blue-600">₹66,310</p>
                  <p className="text-sm text-gray-600 mt-1">25%</p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Card</p>
                  <p className="text-3xl font-bold text-purple-600">₹26,524</p>
                  <p className="text-sm text-gray-600 mt-1">10%</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Store Performance Comparison</h2>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Orders</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Growth</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {storePerformance.map((store) => (
                    <tr key={store.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{store.name}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{store.revenue.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{store.orders}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600">{store.growth}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">⭐ {store.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8">Factory Performance</h2>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Factory Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Orders Processed</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Efficiency</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">On-Time Delivery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {factoryPerformance.map((factory) => (
                    <tr key={factory.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{factory.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{factory.processed}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <span className="text-sm font-semibold text-[#4EB5BE] mr-2">{factory.efficiency}%</span>
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-[#4EB5BE] h-2 rounded-full" style={{ width: `${factory.efficiency}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          factory.onTime >= 90 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {factory.onTime}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Business Summary Reports</h2>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quarterly Performance</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Q1 2025</span>
                    <span className="text-sm font-semibold text-gray-900">₹7,85,420</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Q2 2025</span>
                    <span className="text-sm font-semibold text-gray-900">₹8,52,680</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Q3 2025</span>
                    <span className="text-sm font-semibold text-gray-900">₹9,12,540</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Key Metrics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Stores</span>
                    <span className="text-xl font-bold text-blue-600">8</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Factories</span>
                    <span className="text-xl font-bold text-green-600">3</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Staff</span>
                    <span className="text-xl font-bold text-purple-600">42</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout
      user={user}
      onLogout={onLogout}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
}

export default CommercialDashboard;
