// src/components/AddMappingModal.jsx
import { useState } from 'react';
import { X } from 'lucide-react';

export default function AddMappingModal({ isOpen, onClose, onSave, factories, stores }) {
  const [selectedFactory, setSelectedFactory] = useState('');
  const [selectedStores, setSelectedStores] = useState([]);

  if (!isOpen) return null;

  const toggleStore = (storeName) => {
    setSelectedStores((prev) =>
      prev.includes(storeName)
        ? prev.filter((s) => s !== storeName)
        : [...prev, storeName]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFactory || selectedStores.length === 0) return;
    onSave({ factory: selectedFactory, stores: selectedStores });
    setSelectedFactory('');
    setSelectedStores([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-600 hover:text-gray-900">
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Factory-Store Mapping</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Factory</label>
            <select
              value={selectedFactory}
              onChange={(e) => setSelectedFactory(e.target.value)}
              className="w-full border rounded-lg p-2"
              required
            >
              <option value="">-- Choose Factory --</option>
              {factories.map((f) => (
                <option key={f.id} value={f.name}>{f.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Stores</label>
            <div className="space-y-2 max-h-40 overflow-y-auto border rounded-lg p-2">
              {stores.map((store) => (
                <label key={store.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedStores.includes(store.name)}
                    onChange={() => toggleStore(store.name)}
                  />
                  <span>{store.name}</span>
                </label>
              ))}
            </div>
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
