import { useState } from 'react';
import Layout from '../Layout';
import { DollarSign, TrendingUp, CreditCard, Wallet } from 'lucide-react';

function AccountsDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'payments', label: 'Payment Collection', icon: 'DollarSign' },
    { id: 'expenses', label: 'Expenses', icon: 'TrendingUp' },
    { id: 'reports', label: 'Financial Reports', icon: 'FileText' }
  ];

  const payments = [
    { id: 1, store: 'Store A', date: '2025-10-07', amount: 15420, type: 'Cash', status: 'Pending' },
    { id: 2, store: 'Store B', date: '2025-10-07', amount: 8950, type: 'Online', status: 'Verified' },
    { id: 3, store: 'Store C', date: '2025-10-06', amount: 22100, type: 'Card', status: 'Verified' }
  ];

  const expenses = [
    { id: 1, category: 'Detergent', amount: 5000, date: '2025-10-05', store: 'Store A', description: 'Monthly stock' },
    { id: 2, category: 'Rent', amount: 15000, date: '2025-10-01', store: 'Store B', description: 'October rent' },
    { id: 3, category: 'Utilities', amount: 3500, date: '2025-10-03', store: 'Store A', description: 'Electricity bill' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Verified': 'bg-green-100 text-green-800',
      'Failed': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const handleVerify = (id) => {
    console.log('Verifying payment:', id);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold">₹2,45,680</p>
                <p className="text-xs mt-2 opacity-75">This Month</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <CreditCard size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Pending Payments</p>
                <p className="text-3xl font-bold">₹{payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Total Expenses</p>
                <p className="text-3xl font-bold">₹{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <Wallet size={24} />
                </div>
                <p className="text-sm opacity-90 mb-1">Net Profit</p>
                <p className="text-3xl font-bold">₹2,22,180</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Cash Payments</span>
                      <span className="text-sm font-semibold text-gray-900">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Online Payments</span>
                      <span className="text-sm font-semibold text-gray-900">25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Card Payments</span>
                      <span className="text-sm font-semibold text-gray-900">10%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Expense Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Detergent</span>
                    <span className="text-sm font-semibold text-red-600">₹5,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Rent</span>
                    <span className="text-sm font-semibold text-red-600">₹15,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Utilities</span>
                    <span className="text-sm font-semibold text-red-600">₹3,500</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Payment Collection</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {payments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.store}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{payment.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{payment.type}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {payment.status === 'Pending' && (
                          <button
                            onClick={() => handleVerify(payment.id)}
                            className="px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors text-sm"
                          >
                            Verify
                          </button>
                        )}
                        {payment.status === 'Verified' && (
                          <span className="text-sm text-gray-500">Verified</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'expenses':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Expense Management</h2>
              <button className="px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
                Add Expense
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{expense.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{expense.description}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-red-600">₹{expense.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{expense.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{expense.store}</td>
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
            <h2 className="text-2xl font-bold text-gray-900">Financial Reports</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Revenue</h3>
                <div className="text-center py-6">
                  <p className="text-4xl font-bold text-green-600">₹2,45,680</p>
                  <p className="text-sm text-gray-600 mt-2">October 2025</p>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Expenses</h3>
                <div className="text-center py-6">
                  <p className="text-4xl font-bold text-red-600">₹23,500</p>
                  <p className="text-sm text-gray-600 mt-2">October 2025</p>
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

export default AccountsDashboard;
