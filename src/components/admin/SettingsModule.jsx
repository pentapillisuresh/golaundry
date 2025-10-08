import { useState } from 'react';
import { Plus, Edit2, Trash2, Tag, Shirt, Sparkles, DollarSign } from 'lucide-react';

function SettingsModule() {
  const [activeTab, setActiveTab] = useState('categories');

  const [categories, setCategories] = useState([
    { id: 1, name: 'Shirts', description: 'All types of shirts', isActive: true },
    { id: 2, name: 'Jeans', description: 'Denim wear', isActive: true },
    { id: 3, name: 'Sarees', description: 'Traditional wear', isActive: true },
    { id: 4, name: 'Suits', description: 'Formal wear', isActive: true }
  ]);

  const [garments, setGarments] = useState([
    { id: 1, name: 'Cotton Shirt', category: 'Shirts', isActive: true },
    { id: 2, name: 'Formal Shirt', category: 'Shirts', isActive: true },
    { id: 3, name: 'Slim Fit Jeans', category: 'Jeans', isActive: true },
    { id: 4, name: 'Silk Saree', category: 'Sarees', isActive: true },
    { id: 5, name: 'Business Suit', category: 'Suits', isActive: true }
  ]);

  const [services, setServices] = useState([
    { id: 1, name: 'Wash', description: 'Regular washing', basePrice: 30, isActive: true },
    { id: 2, name: 'Iron', description: 'Ironing service', basePrice: 15, isActive: true },
    { id: 3, name: 'Dry Clean', description: 'Dry cleaning', basePrice: 80, isActive: true },
    { id: 4, name: 'Wash + Iron', description: 'Combined service', basePrice: 40, isActive: true }
  ]);

  const [pricing, setPricing] = useState([
    { id: 1, garment: 'Cotton Shirt', service: 'Wash', price: 30 },
    { id: 2, garment: 'Cotton Shirt', service: 'Iron', price: 15 },
    { id: 3, garment: 'Cotton Shirt', service: 'Dry Clean', price: 80 },
    { id: 4, garment: 'Silk Saree', service: 'Dry Clean', price: 150 },
    { id: 5, garment: 'Business Suit', service: 'Dry Clean', price: 200 }
  ]);

  const tabs = [
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'garments', label: 'Garments', icon: Shirt },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'pricing', label: 'Pricing', icon: DollarSign }
  ];

  const handleDelete = (id, type) => {
    if (type === 'category') {
      setCategories(categories.filter(c => c.id !== id));
    } else if (type === 'garment') {
      setGarments(garments.filter(g => g.id !== id));
    } else if (type === 'service') {
      setServices(services.filter(s => s.id !== id));
    } else if (type === 'pricing') {
      setPricing(pricing.filter(p => p.id !== id));
    }
  };

  const toggleStatus = (id, type) => {
    if (type === 'category') {
      setCategories(categories.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c));
    } else if (type === 'garment') {
      setGarments(garments.map(g => g.id === id ? { ...g, isActive: !g.isActive } : g));
    } else if (type === 'service') {
      setServices(services.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-4 border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-semibold transition-all ${
                activeTab === tab.id
                  ? 'text-[#4EB5BE] border-b-2 border-[#4EB5BE]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon size={18} className="inline mr-2" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'categories' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Categories</h2>
            <button className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
              <Plus size={20} className="mr-2" />
              Add Category
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{category.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{category.description}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(category.id, 'category')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          category.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {category.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id, 'category')}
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

      {activeTab === 'garments' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Garments</h2>
            <button className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
              <Plus size={20} className="mr-2" />
              Add Garment
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Garment Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {garments.map((garment) => (
                  <tr key={garment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{garment.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{garment.category}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(garment.id, 'garment')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          garment.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {garment.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(garment.id, 'garment')}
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

      {activeTab === 'services' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Services</h2>
            <button className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
              <Plus size={20} className="mr-2" />
              Add Service
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Service Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Base Price</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {services.map((service) => (
                  <tr key={service.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{service.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{service.description}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{service.basePrice}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(service.id, 'service')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {service.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(service.id, 'service')}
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

      {activeTab === 'pricing' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Manage Pricing</h2>
            <button className="flex items-center px-4 py-2 bg-[#4EB5BE] text-white rounded-lg hover:bg-[#3da4ad] transition-colors">
              <Plus size={20} className="mr-2" />
              Add Pricing
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Garment</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Service</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pricing.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.garment}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.service}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#4EB5BE]">₹{item.price}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, 'pricing')}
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
    </div>
  );
}

export default SettingsModule;
