import { useState } from 'react';
import { X } from 'lucide-react';

export default function AddUserModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    role: '',
    store: '',
    factory: '',
    isActive: true,
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
    setFormData({
      name: '',
      email: '',
      mobile: '',
      role: '',
      store: '',
      factory: '',
      isActive: true,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-gray-900 mb-4">Add New User</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-[#4EB5BE] focus:border-[#4EB5BE]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-[#4EB5BE] focus:border-[#4EB5BE]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-[#4EB5BE] focus:border-[#4EB5BE]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-[#4EB5BE] focus:border-[#4EB5BE]"
            >
              <option value="">Select Role</option>
              <option value="Store Manager">Store Manager</option>
              <option value="Factory">Factory</option>
              <option value="Accounts">Accounts</option>
              <option value="Commercial">Commercial</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {(formData.role === 'Store Manager' || formData.role === 'Factory') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {formData.role === 'Store Manager' ? 'Assign Store' : 'Assign Factory'}
              </label>
              <input
                type="text"
                name={formData.role === 'Store Manager' ? 'store' : 'factory'}
                value={formData.role === 'Store Manager' ? formData.store : formData.factory}
                onChange={handleChange}
                placeholder={`Enter ${formData.role === 'Store Manager' ? 'Store' : 'Factory'} Name`}
                className="w-full border rounded-lg px-3 py-2 focus:ring-[#4EB5BE] focus:border-[#4EB5BE]"
              />
            </div>
          )}

          <div className="flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad]"
            >
              Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
