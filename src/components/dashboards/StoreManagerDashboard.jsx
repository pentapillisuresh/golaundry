import { useState } from 'react';
import Layout from '../Layout';
import { Users, ShoppingCart, Package, Truck, FileText, Plus, Search } from 'lucide-react';

function StoreManagerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showCreateOrder, setShowCreateOrder] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'customers', label: 'Customers', icon: 'Users' },
    { id: 'orders', label: 'Orders', icon: 'ShoppingCart' },
    { id: 'pickup', label: 'Pickup Requests', icon: 'Package' },
    { id: 'delivery', label: 'Delivery', icon: 'Truck' },
    { id: 'reports', label: 'Reports', icon: 'FileText' }
  ];

  const customers = [
    { id: 1, name: 'Rajesh Kumar', mobile: '9876543210', address: 'MG Road, Bangalore', totalOrders: 15 },
    { id: 2, name: 'Priya Sharma', mobile: '9876543211', address: 'Koramangala, Bangalore', totalOrders: 8 },
    { id: 3, name: 'Amit Patel', mobile: '9876543212', address: 'Indiranagar, Bangalore', totalOrders: 22 }
  ];

  const orders = [
    { id: 'ORD-1001', customer: 'Rajesh Kumar', items: 12, amount: 1250, status: 'In Process', date: '2025-10-07' },
    { id: 'ORD-1002', customer: 'Priya Sharma', items: 8, amount: 890, status: 'Ready', date: '2025-10-07' },
    { id: 'ORD-1003', customer: 'Amit Patel', items: 15, amount: 1680, status: 'Delivered', date: '2025-10-06' }
  ];

  const pickupRequests = [
    { id: 'PK-101', customer: 'Anita Desai', type: 'App', address: 'MG Road, Bangalore', time: '2:30 PM', status: 'Pending' },
    { id: 'PK-102', customer: 'Rahul Mehta', type: 'Call', address: 'Koramangala, Bangalore', time: '3:00 PM', status: 'Assigned' }
  ];

  const deliveryOrders = [
    { id: 'ORD-1002', customer: 'Priya Sharma', items: 8, amount: 890, deliveryDate: '2025-10-07' },
    { id: 'ORD-1006', customer: 'Vikram Singh', items: 20, amount: 2100, deliveryDate: '2025-10-08' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Assigned': 'bg-blue-100 text-blue-800',
      'In Process': 'bg-blue-100 text-blue-800',
      'Ready': 'bg-green-100 text-green-800',
      'Delivered': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Users size={24} className="text-blue-500" />
                  <span className="text-sm font-semibold text-green-600">+12</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <ShoppingCart size={24} className="text-green-500" />
                  <span className="text-sm font-semibold text-green-600">+5</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">Active Orders</p>
                <p className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status !== 'Delivered').length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Package size={24} className="text-orange-500" />
                  <span className="text-sm font-semibold text-orange-600">{pickupRequests.length}</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">Pickup Requests</p>
                <p className="text-2xl font-bold text-gray-900">{pickupRequests.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <Truck size={24} className="text-purple-500" />
                  <span className="text-sm font-semibold text-purple-600">{deliveryOrders.length}</span>
                </div>
                <p className="text-gray-600 text-sm mb-1">Ready for Delivery</p>
                <p className="text-2xl font-bold text-gray-900">{deliveryOrders.length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Today's Revenue</h3>
                <div className="text-center py-8">
                  <p className="text-5xl font-bold text-[#4EB5BE] mb-2">₹15,420</p>
                  <p className="text-sm text-gray-600">From {orders.length} orders</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'customers':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Customer Management</h2>
              <div className="flex space-x-4">
                <div className="relative">
                  <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4EB5BE]"
                  />
                </div>
                <button
                  onClick={() => setShowAddCustomer(true)}
                  className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
                >
                  <Plus size={20} className="mr-2" />
                  Add Customer
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mobile</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Total Orders</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {customers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{customer.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{customer.mobile}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{customer.address}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-[#4EB5BE]">{customer.totalOrders}</td>
                      <td className="px-6 py-4">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Order Management</h2>
              <button
                onClick={() => setShowCreateOrder(true)}
                className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
              >
                <Plus size={20} className="mr-2" />
                Create Order
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.items}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{order.amount}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'pickup':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Pickup Requests</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Request ID</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {pickupRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{request.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{request.customer}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          request.type === 'App' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {request.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{request.address}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{request.time}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors text-sm">
                          Assign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'delivery':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Delivery Management</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Delivery Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {deliveryOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.items}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{order.amount}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.deliveryDate}</td>
                      <td className="px-6 py-4">
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                          Mark Delivered
                        </button>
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
            <h2 className="text-2xl font-bold text-gray-900">Store Reports</h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90 mb-2">Today's Collection</p>
                <p className="text-3xl font-bold">₹15,420</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90 mb-2">Orders Today</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <p className="text-sm opacity-90 mb-2">Items Processed</p>
                <p className="text-3xl font-bold">145</p>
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

export default StoreManagerDashboard;
