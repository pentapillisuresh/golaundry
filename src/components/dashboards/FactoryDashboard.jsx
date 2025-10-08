import { useState } from 'react';
import Layout from '../Layout';
import { Package, Clock, CheckCircle, Truck } from 'lucide-react';

function FactoryDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'orders', label: 'Assigned Orders', icon: 'ShoppingCart' },
    { id: 'work-progress', label: 'Work Progress', icon: 'Package' },
    { id: 'stores', label: 'Assigned Stores', icon: 'Building2' }
  ];

  const orders = [
    { id: 'ORD-1001', store: 'Store A', items: 12, deliveryDate: '2025-10-08', status: 'Received', priority: 'High' },
    { id: 'ORD-1002', store: 'Store B', items: 8, deliveryDate: '2025-10-09', status: 'In Process', priority: 'Medium' },
    { id: 'ORD-1003', store: 'Store C', items: 15, deliveryDate: '2025-10-10', status: 'Ready', priority: 'High' },
    { id: 'ORD-1004', store: 'Store A', items: 6, deliveryDate: '2025-10-08', status: 'Dispatched', priority: 'Low' }
  ];

  const assignedStores = [
    { id: 1, name: 'Store A', location: 'MG Road', activeOrders: 5, completedOrders: 45 },
    { id: 2, name: 'Store B', location: 'Koramangala', activeOrders: 3, completedOrders: 38 }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Received': 'bg-blue-100 text-blue-800',
      'In Process': 'bg-yellow-100 text-yellow-800',
      'Ready': 'bg-green-100 text-green-800',
      'Dispatched': 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'bg-red-100 text-red-800',
      'Medium': 'bg-orange-100 text-orange-800',
      'Low': 'bg-gray-100 text-gray-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const handleStatusChange = (orderId, newStatus) => {
    console.log(`Changing order ${orderId} status to ${newStatus}`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Package size={24} className="text-blue-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock size={24} className="text-yellow-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">In Process</p>
                <p className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'In Process').length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle size={24} className="text-green-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">Ready</p>
                <p className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'Ready').length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Truck size={24} className="text-purple-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">Dispatched</p>
                <p className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'Dispatched').length}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Work Progress</h3>
              <div className="space-y-4">
                {orders.filter(o => o.status === 'In Process').map((order) => (
                  <div key={order.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">{order.id} - {order.store}</span>
                      <span className="text-sm font-semibold text-gray-900">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-[#4EB5BE] h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Assigned Stores</h3>
              <div className="grid grid-cols-2 gap-4">
                {assignedStores.map((store) => (
                  <div key={store.id} className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">{store.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{store.location}</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Active: <span className="font-semibold text-[#4EB5BE]">{store.activeOrders}</span></span>
                      <span className="text-gray-600">Completed: <span className="font-semibold text-green-600">{store.completedOrders}</span></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Assigned Orders</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Delivery Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.store}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.items}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.deliveryDate}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(order.priority)}`}>
                          {order.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#4EB5BE]"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        >
                          <option value="Received">Received</option>
                          <option value="In Process">In Process</option>
                          <option value="Ready">Ready</option>
                          <option value="Dispatched">Dispatched</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'work-progress':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Work Progress Tracking</h2>
            <div className="grid grid-cols-1 gap-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{order.id}</h3>
                      <p className="text-sm text-gray-600">{order.store} • {order.items} items</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          order.status === 'Received' || order.status === 'In Process' || order.status === 'Ready' || order.status === 'Dispatched'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          ✓
                        </div>
                        <span className="text-sm font-medium text-gray-700">Received</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          order.status === 'In Process' || order.status === 'Ready' || order.status === 'Dispatched'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          ✓
                        </div>
                        <span className="text-sm font-medium text-gray-700">In Process</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          order.status === 'Ready' || order.status === 'Dispatched'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          ✓
                        </div>
                        <span className="text-sm font-medium text-gray-700">Ready</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          order.status === 'Dispatched'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          ✓
                        </div>
                        <span className="text-sm font-medium text-gray-700">Dispatched</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'stores':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Assigned Stores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assignedStores.map((store) => (
                <div key={store.id} className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{store.name}</h3>
                  <p className="text-gray-600 mb-4">{store.location}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Active Orders</p>
                      <p className="text-2xl font-bold text-blue-600">{store.activeOrders}</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Completed</p>
                      <p className="text-2xl font-bold text-green-600">{store.completedOrders}</p>
                    </div>
                  </div>
                </div>
              ))}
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

export default FactoryDashboard;
