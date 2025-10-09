// src/admin/FactoryStoreManagement.jsx
import { useState } from 'react';
import { Plus, Edit2, Trash2, Building2, Factory, Link } from 'lucide-react';
import AddStoreModal from '../models/AddStoreModal';
import AddFactoryModal from '../models/AddFactoryModal';
import AddMappingModal from '../models/AddMappingModal';

function FactoryStoreManagement() {
  const [activeView, setActiveView] = useState('stores');
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [showFactoryModal, setShowFactoryModal] = useState(false);
  const [showMappingModal, setShowMappingModal] = useState(false);

  const [stores, setStores] = useState([
    { id: 1, name: 'Store A', address: 'MG Road', city: 'Bangalore', mobile: '9876543210', isActive: true },
  ]);
  const [factories, setFactories] = useState([
    { id: 1, name: 'Factory A', address: 'Industrial Area', mobile: '9876543220', isActive: true },
  ]);
  const [mappings, setMappings] = useState([
    { id: 1, factory: 'Factory A', stores: ['Store A'] },
  ]);

  // Add handlers
  const handleAddStore = (newStore) => {
    const id = stores.length ? stores[stores.length - 1].id + 1 : 1;
    setStores([...stores, { id, ...newStore }]);
  };
  const handleAddFactory = (newFactory) => {
    const id = factories.length ? factories[factories.length - 1].id + 1 : 1;
    setFactories([...factories, { id, ...newFactory }]);
  };
  const handleAddMapping = (newMapping) => {
    const id = mappings.length ? mappings[mappings.length - 1].id + 1 : 1;
    setMappings([...mappings, { id, ...newMapping }]);
  };

  const handleDelete = (id, type) => {
    if (type === 'store') setStores(stores.filter((s) => s.id !== id));
    else if (type === 'factory') setFactories(factories.filter((f) => f.id !== id));
  };

  const toggleStatus = (id, type) => {
    if (type === 'store')
      setStores(stores.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)));
    else if (type === 'factory')
      setFactories(factories.map((f) => (f.id === id ? { ...f, isActive: !f.isActive } : f)));
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        {[
          { id: 'stores', icon: <Building2 size={18} />, label: 'Stores' },
          { id: 'factories', icon: <Factory size={18} />, label: 'Factories' },
          { id: 'mapping', icon: <Link size={18} />, label: 'Factory-Store Mapping' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveView(tab.id)}
            className={`px-6 py-3 font-semibold ${
              activeView === tab.id ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.icon}
            <span className="ml-2">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Stores */}
      {activeView === 'stores' && (
        <div>
          <div className="flex justify-between mb-6">
            <h2 className="text-2xl font-bold">Manage Stores</h2>
            <button onClick={() => setShowStoreModal(true)} className="bg-[#4EB5BE] text-white px-4 py-2 rounded-lg flex items-center">
              <Plus size={20} className="mr-2" /> Add Store
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Store Name</th>
                  <th className="px-6 py-3 text-left">Address</th>
                  <th className="px-6 py-3 text-left">City</th>
                  <th className="px-6 py-3 text-left">Mobile</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stores.map((store) => (
                  <tr key={store.id}>
                    <td className="px-6 py-4">{store.name}</td>
                    <td className="px-6 py-4">{store.address}</td>
                    <td className="px-6 py-4">{store.city}</td>
                    <td className="px-6 py-4">{store.mobile}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(store.id, 'store')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          store.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {store.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(store.id, 'store')} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Factories */}
      {activeView === 'factories' && (
        <div>
          <div className="flex justify-between mb-6">
            <h2 className="text-2xl font-bold">Manage Factories</h2>
            <button onClick={() => setShowFactoryModal(true)} className="bg-[#4EB5BE] text-white px-4 py-2 rounded-lg flex items-center">
              <Plus size={20} className="mr-2" /> Add Factory
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Factory Name</th>
                  <th className="px-6 py-3 text-left">Address</th>
                  <th className="px-6 py-3 text-left">Mobile</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {factories.map((factory) => (
                  <tr key={factory.id}>
                    <td className="px-6 py-4">{factory.name}</td>
                    <td className="px-6 py-4">{factory.address}</td>
                    <td className="px-6 py-4">{factory.mobile}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(factory.id, 'factory')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          factory.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {factory.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(factory.id, 'factory')} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mapping */}
      {activeView === 'mapping' && (
        <div>
          <div className="flex justify-between mb-6">
            <h2 className="text-2xl font-bold">Factory-Store Mappings</h2>
            <button onClick={() => setShowMappingModal(true)} className="bg-[#4EB5BE] text-white px-4 py-2 rounded-lg flex items-center">
              <Plus size={20} className="mr-2" /> Add Mapping
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Factory</th>
                  <th className="px-6 py-3 text-left">Stores</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {mappings.map((map) => (
                  <tr key={map.id}>
                    <td className="px-6 py-4">{map.factory}</td>
                    <td className="px-6 py-4">{map.stores.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      <AddStoreModal isOpen={showStoreModal} onClose={() => setShowStoreModal(false)} onSave={handleAddStore} />
      <AddFactoryModal isOpen={showFactoryModal} onClose={() => setShowFactoryModal(false)} onSave={handleAddFactory} />
      <AddMappingModal
        isOpen={showMappingModal}
        onClose={() => setShowMappingModal(false)}
        onSave={handleAddMapping}
        factories={factories}
        stores={stores}
      />
    </div>
  );
}

export default FactoryStoreManagement;
