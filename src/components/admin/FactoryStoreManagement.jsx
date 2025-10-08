import { useState } from 'react';
import { Plus, Edit2, Trash2, Building2, Factory, Link } from 'lucide-react';

function FactoryStoreManagement() {
  const [activeView, setActiveView] = useState('stores');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  const [stores, setStores] = useState([
    { id: 1, name: 'Store A', address: 'MG Road, Bangalore', city: 'Bangalore', mobile: '9876543210', isActive: true },
    { id: 2, name: 'Store B', address: 'Koramangala, Bangalore', city: 'Bangalore', mobile: '9876543211', isActive: true },
    { id: 3, name: 'Store C', address: 'Indiranagar, Bangalore', city: 'Bangalore', mobile: '9876543212', isActive: true }
  ]);

  const [factories, setFactories] = useState([
    { id: 1, name: 'Factory A', address: 'Industrial Area, Bangalore', mobile: '9876543220', isActive: true },
    { id: 2, name: 'Factory B', address: 'Peenya, Bangalore', mobile: '9876543221', isActive: true },
    { id: 3, name: 'Factory C', address: 'Whitefield, Bangalore', mobile: '9876543222', isActive: true }
  ]);

  const [mappings, setMappings] = useState([
    { id: 1, factory: 'Factory A', stores: ['Store A', 'Store B'] },
    { id: 2, factory: 'Factory B', stores: ['Store C'] },
    { id: 3, factory: 'Factory C', stores: ['Store A'] }
  ]);

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const handleDelete = (id, type) => {
    if (type === 'store') {
      setStores(stores.filter(s => s.id !== id));
    } else if (type === 'factory') {
      setFactories(factories.filter(f => f.id !== id));
    }
  };

  const toggleStatus = (id, type) => {
    if (type === 'store') {
      setStores(stores.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
    } else if (type === 'factory') {
      setFactories(factories.map(f => f.id === id ? { ...f, isActive: !f.isActive } : f));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveView('stores')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeView === 'stores'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Building2 size={18} className="inline mr-2" />
          Stores
        </button>
        <button
          onClick={() => setActiveView('factories')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeView === 'factories'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Factory size={18} className="inline mr-2" />
          Factories
        </button>
        <button
          onClick={() => setActiveView('mapping')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeView === 'mapping'
              ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Link size={18} className="inline mr-2" />
          Factory-Store Mapping
        </button>
      </div>

      {activeView === 'stores' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Stores</h2>
            <button
              onClick={() => openModal('store')}
              className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
            >
              <Plus size={20} className="mr-2" />
              Add Store
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Store Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">City</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mobile</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {stores.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{store.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{store.address}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{store.city}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{store.mobile}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(store.id, 'store')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          store.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {store.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(store.id, 'store')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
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
        </div>
      )}

      {activeView === 'factories' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Factories</h2>
            <button
              onClick={() => openModal('factory')}
              className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
            >
              <Plus size={20} className="mr-2" />
              Add Factory
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Factory Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mobile</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {factories.map((factory) => (
                  <tr key={factory.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{factory.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{factory.address}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{factory.mobile}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(factory.id, 'factory')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          factory.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {factory.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(factory.id, 'factory')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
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
        </div>
      )}

      {activeView === 'mapping' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Factory-Store Mapping</h2>
            <button
              onClick={() => openModal('mapping')}
              className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors"
            >
              <Plus size={20} className="mr-2" />
              Add Mapping
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mappings.map((mapping) => (
              <div key={mapping.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{mapping.factory}</h3>
                  <Factory size={24} className="text-[#4EB5BE]" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Assigned Stores:</p>
                  {mapping.stores.map((store, idx) => (
                    <div key={idx} className="flex items-center p-2 bg-gray-50 rounded">
                      <Building2 size={16} className="text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{store}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default FactoryStoreManagement;
