import { X } from 'lucide-react';
import { useState } from 'react';

export default function AddPricingModal({ isOpen, onClose, onAdd, garments, services }) {
  const [garment, setGarment] = useState('');
  const [service, setService] = useState('');
  const [price, setPrice] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ id: Date.now(), garment, service, price: Number(price) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Add Pricing</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Garment</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              value={garment}
              onChange={(e) => setGarment(e.target.value)}
              required
            >
              <option value="">Select Garment</option>
              {garments.map((g) => (
                <option key={g.id} value={g.name}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option value="">Select Service</option>
              {services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <input
            type="number"
            placeholder="Price"
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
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
