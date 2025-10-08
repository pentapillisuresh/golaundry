import { Users, Building2, Factory, ShoppingCart, TrendingUp, Clock, CheckCircle, Package } from 'lucide-react';

function DashboardOverview() {
  const stats = [
    { label: 'Total Customers', value: '1,248', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Active Stores', value: '8', icon: Building2, color: 'bg-green-500', change: '+2' },
    { label: 'Active Factories', value: '3', icon: Factory, color: 'bg-purple-500', change: '0' },
    { label: 'Pending Orders', value: '45', icon: Clock, color: 'bg-orange-500', change: '+8' },
    { label: 'Completed Orders', value: '892', icon: CheckCircle, color: 'bg-teal-500', change: '+34' },
    { label: 'Total Revenue', value: '₹2,45,680', icon: TrendingUp, color: 'bg-pink-500', change: '+18%' }
  ];

  const recentOrders = [
    { id: 'ORD-1001', customer: 'Rajesh Kumar', store: 'Store A', items: 12, amount: '₹1,250', status: 'In Process' },
    { id: 'ORD-1002', customer: 'Priya Sharma', store: 'Store B', items: 8, amount: '₹890', status: 'Ready' },
    { id: 'ORD-1003', customer: 'Amit Patel', store: 'Store C', items: 15, amount: '₹1,680', status: 'Delivered' },
    { id: 'ORD-1004', customer: 'Sneha Reddy', store: 'Store A', items: 6, amount: '₹540', status: 'Pending' },
    { id: 'ORD-1005', customer: 'Vikram Singh', store: 'Store D', items: 20, amount: '₹2,100', status: 'In Process' }
  ];

  const pickupRequests = [
    { id: 'PK-101', customer: 'Anita Desai', type: 'App', address: 'MG Road, Bangalore', time: '2:30 PM' },
    { id: 'PK-102', customer: 'Rahul Mehta', type: 'Call', address: 'Koramangala, Bangalore', time: '3:00 PM' },
    { id: 'PK-103', customer: 'Meera Iyer', type: 'App', address: 'Indiranagar, Bangalore', time: '4:15 PM' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'In Process': 'bg-blue-100 text-blue-800',
      'Ready': 'bg-green-100 text-green-800',
      'Delivered': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-green-600">{stat.change}</span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <ShoppingCart size={20} className="mr-2 text-[#4EB5BE]" />
            Recent Orders
          </h3>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-600">{order.customer} • {order.store}</p>
                </div>
                <div className="text-right mr-4">
                  <p className="font-semibold text-gray-900">{order.amount}</p>
                  <p className="text-sm text-gray-600">{order.items} items</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Package size={20} className="mr-2 text-[#4EB5BE]" />
            Pickup Requests
          </h3>
          <div className="space-y-3">
            {pickupRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[#4EB5BE] transition-colors">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{request.customer}</p>
                  <p className="text-sm text-gray-600">{request.address}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-1 ${
                    request.type === 'App' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {request.type}
                  </span>
                  <p className="text-sm text-gray-600">{request.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Work Progress</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Factory A - Processing</span>
              <span className="text-sm font-semibold text-gray-900">75%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#4EB5BE] h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Factory B - Processing</span>
              <span className="text-sm font-semibold text-gray-900">60%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Factory C - Processing</span>
              <span className="text-sm font-semibold text-gray-900">90%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOverview;
