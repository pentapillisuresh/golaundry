import { X } from 'lucide-react';
import { useState } from 'react';

export default function AddServiceModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [basePrice, setBasePrice] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ id: Date.now(), name, description, basePrice: Number(basePrice), isActive: true });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Add Service</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Service Name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Base Price"
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            value={basePrice}
            onChange={(e) => setBasePrice(e.target.value)}
            required
          />

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#4EB5BE] text-white px-4 py-2 rounded-lg hover:bg-[#3da4ad]"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
