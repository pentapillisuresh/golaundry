import { useState } from 'react';
import { CheckCircle, XCircle, Clock, DollarSign } from 'lucide-react';

function AccountsBilling() {
  const [activeTab, setActiveTab] = useState('pending');

  const pendingPayments = [
    { id: 1, store: 'Store A', date: '2025-10-07', amount: 15420, orders: 12, type: 'Daily Settlement' },
    { id: 2, store: 'Store B', date: '2025-10-07', amount: 8950, orders: 8, type: 'Daily Settlement' },
    { id: 3, store: 'Store C', date: '2025-10-06', amount: 22100, orders: 15, type: 'Daily Settlement' }
  ];

  const approvedPayments = [
    { id: 1, store: 'Store D', date: '2025-10-06', amount: 18500, orders: 14, type: 'Daily Settlement', approvedBy: 'Admin' },
    { id: 2, store: 'Store A', date: '2025-10-05', amount: 12300, orders: 10, type: 'Daily Settlement', approvedBy: 'Admin' }
  ];

  const rejectedPayments = [
    { id: 1, store: 'Store B', date: '2025-10-05', amount: 5400, orders: 5, type: 'Daily Settlement', reason: 'Mismatch in records' }
  ];

  const handleApprove = (id) => {
    console.log('Approved payment:', id);
  };

  const handleReject = (id) => {
    console.log('Rejected payment:', id);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-90">Pending Payments</p>
            <Clock size={24} />
          </div>
          <p className="text-3xl font-bold">{pendingPayments.length}</p>
          <p className="text-sm mt-2 opacity-90">₹{pendingPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-90">Approved Payments</p>
            <CheckCircle size={24} />
          </div>
          <p className="text-3xl font-bold">{approvedPayments.length}</p>
          <p className="text-sm mt-2 opacity-90">₹{approvedPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-90">Rejected Payments</p>
            <XCircle size={24} />
          </div>
          <p className="text-3xl font-bold">{rejectedPayments.length}</p>
          <p className="text-sm mt-2 opacity-90">₹{rejectedPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-[#4EB5BE] to-[#3da4ad] rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-90">Total Revenue</p>
            <DollarSign size={24} />
          </div>
          <p className="text-3xl font-bold">₹2,45,680</p>
          <p className="text-sm mt-2 opacity-90">This Month</p>
        </div>
      </div>

      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'pending'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Pending Approvals
        </button>
        <button
          onClick={() => setActiveTab('approved')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'approved'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Approved
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'rejected'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Rejected
        </button>
      </div>

      {activeTab === 'pending' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pendingPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.store}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.orders}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.type}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleApprove(payment.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(payment.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'approved' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Approved By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {approvedPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.store}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.orders}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.approvedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'rejected' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rejectedPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.store}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.date}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-red-600">₹{payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.orders}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AccountsBilling;
