// src/components/AddStoreModal.jsx
import { useState } from 'react';
import { X } from 'lucide-react';

export default function AddStoreModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    mobile: '',
    isActive: true
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: '', address: '', city: '', mobile: '', isActive: true });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-600 hover:text-gray-900">
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Store</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Store Name</label>
            <input name="name" value={formData.name} onChange={handleChange} required className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input name="address" value={formData.address} onChange={handleChange} required className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">City</label>
            <input name="city" value={formData.city} onChange={handleChange} required className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Mobile</label>
            <input name="mobile" value={formData.mobile} onChange={handleChange} required pattern="[0-9]{10}" className="w-full border rounded-lg p-2 mt-1" />
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad]">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
