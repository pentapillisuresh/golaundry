import { useState } from 'react';
import { Plus, Edit2, Trash2, UserCheck, UserX, Key } from 'lucide-react';
import AddUserModal from '../models/AddUserModal';

function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', mobile: '9876543210', role: 'Store Manager', store: 'Store A', isActive: true },
    { id: 2, name: 'Priya Sharma', email: 'priya@example.com', mobile: '9876543211', role: 'Store Manager', store: 'Store B', isActive: true },
    { id: 3, name: 'Amit Patel', email: 'amit@example.com', mobile: '9876543212', role: 'Factory', factory: 'Factory A', isActive: true },
    { id: 4, name: 'Sneha Reddy', email: 'sneha@example.com', mobile: '9876543213', role: 'Accounts', isActive: true },
    { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', mobile: '9876543214', role: 'Commercial', isActive: false }
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleToggleStatus = (id) => {
    setUsers(users.map(user =>
      user.id === id ? { ...user, isActive: !user.isActive } : user
    ));
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleResetPassword = (id) => {
    console.log('Reset password for user:', id);
  };

  const handleAddUser = (newUser) => {
    setUsers([...users, { id: Date.now(), ...newUser }]);
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      'Store Manager': 'bg-blue-100 text-blue-800',
      'Factory': 'bg-purple-100 text-purple-800',
      'Accounts': 'bg-green-100 text-green-800',
      'Commercial': 'bg-orange-100 text-orange-800',
      'Admin': 'bg-red-100 text-red-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add New User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Total Users</p>
          <p className="text-3xl font-bold text-gray-900">{users.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Active Users</p>
          <p className="text-3xl font-bold text-green-600">{users.filter(u => u.isActive).length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Inactive Users</p>
          <p className="text-3xl font-bold text-red-600">{users.filter(u => !u.isActive).length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-1">Store Managers</p>
          <p className="text-3xl font-bold text-blue-600">{users.filter(u => u.role === 'Store Manager').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mobile</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Assignment</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.mobile}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(user.role)}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.store || user.factory || '-'}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleToggleStatus(user.id)}
                    className={`flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      user.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {user.isActive ? <UserCheck size={14} className="mr-1" /> : <UserX size={14} className="mr-1" />}
                    {user.isActive ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleResetPassword(user.id)}
                      className="p-2 text-orange-600 hover:bg-orange-50 rounded"
                      title="Reset Password"
                    >
                      <Key size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleAddUser}
      />
    </div>
  );
}

export default UserManagement;
