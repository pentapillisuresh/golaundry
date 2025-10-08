import { useState } from 'react';
import { Download, Filter, TrendingUp, ShoppingCart } from 'lucide-react';

function ReportsModule() {
  const [reportType, setReportType] = useState('sales');
  const [dateFrom, setDateFrom] = useState('2025-10-01');
  const [dateTo, setDateTo] = useState('2025-10-07');

  const salesReports = [
    { orderId: 'ORD-1001', date: '2025-10-07', store: 'Store A', amount: 1250, status: 'Delivered', paymentType: 'Cash' },
    { orderId: 'ORD-1002', date: '2025-10-07', store: 'Store B', amount: 890, status: 'Ready', paymentType: 'Online' },
    { orderId: 'ORD-1003', date: '2025-10-06', store: 'Store C', amount: 1680, status: 'Delivered', paymentType: 'Card' },
    { orderId: 'ORD-1004', date: '2025-10-06', store: 'Store A', amount: 540, status: 'In Process', paymentType: 'Cash' },
    { orderId: 'ORD-1005', date: '2025-10-05', store: 'Store D', amount: 2100, status: 'Delivered', paymentType: 'Online' }
  ];

  const orderReports = [
    { orderId: 'ORD-1001', customer: 'Rajesh Kumar', store: 'Store A', items: 12, covers: 2, status: 'Delivered' },
    { orderId: 'ORD-1002', customer: 'Priya Sharma', store: 'Store B', items: 8, covers: 1, status: 'Ready' },
    { orderId: 'ORD-1003', customer: 'Amit Patel', store: 'Store C', items: 15, covers: 3, status: 'Delivered' },
    { orderId: 'ORD-1004', customer: 'Sneha Reddy', store: 'Store A', items: 6, covers: 1, status: 'In Process' },
    { orderId: 'ORD-1005', customer: 'Vikram Singh', store: 'Store D', items: 20, covers: 4, status: 'Delivered' }
  ];

  const totalSales = salesReports.reduce((sum, report) => sum + report.amount, 0);
  const totalOrders = orderReports.length;
  const totalItems = orderReports.reduce((sum, report) => sum + report.items, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <div className="flex items-center space-x-4">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4EB5BE]"
            >
              <option value="sales">Sales Report</option>
              <option value="orders">Order Report</option>
            </select>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4EB5BE]"
            />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4EB5BE]"
            />
            <button className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
              <Filter size={18} className="mr-2" />
              Filter
            </button>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download size={18} className="mr-2" />
              Download
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm opacity-90">Total Sales</p>
              <TrendingUp size={24} />
            </div>
            <p className="text-3xl font-bold">₹{totalSales.toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm opacity-90">Total Orders</p>
              <ShoppingCart size={24} />
            </div>
            <p className="text-3xl font-bold">{totalOrders}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm opacity-90">Total Items</p>
              <ShoppingCart size={24} />
            </div>
            <p className="text-3xl font-bold">{totalItems}</p>
          </div>
        </div>

        {reportType === 'sales' && (
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Payment Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {salesReports.map((report) => (
                  <tr key={report.orderId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{report.orderId}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{report.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{report.store}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{report.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        report.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        report.status === 'Ready' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{report.paymentType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportType === 'orders' && (
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Items Count</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Covers Count</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orderReports.map((report) => (
                  <tr key={report.orderId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{report.orderId}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{report.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{report.store}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#4EB5BE]">{report.items}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#4EB5BE]">{report.covers}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        report.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        report.status === 'Ready' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReportsModule;
