import React, { useState, useEffect } from 'react';
import { InventoryItem } from '../../types';
import { getInventoryItems, saveInventoryItem, deleteInventoryItem } from '../../utils/inventoryStorage';

const InventoryManagement: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    minThreshold: '',
    location: '',
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = () => {
    setItems(getInventoryItems());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const item: InventoryItem = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      minThreshold: parseInt(formData.minThreshold),
      location: formData.location,
      notes: formData.notes || undefined,
    };

    saveInventoryItem(item);
    setSuccess('Inventory item added successfully!');
    setShowAddForm(false);
    setFormData({
      name: '',
      category: '',
      quantity: '',
      unit: '',
      minThreshold: '',
      location: '',
      notes: '',
    });
    loadItems();
    setTimeout(() => setSuccess(''), 3000);
  };


  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteInventoryItem(id);
      loadItems();
    }
  };

  const lowStockItems = items.filter(i => i.quantity <= i.minThreshold);

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Inventory Management</h2>
          {lowStockItems.length > 0 && (
            <p className="text-red-600 text-sm mt-2">
              ⚠️ {lowStockItems.length} item(s) below threshold
            </p>
          )}
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Item'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Inventory Item</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Item Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Category *</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Quantity *</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min={0}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Unit *</label>
              <input
                type="text"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                placeholder="e.g., boxes, units"
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Min Threshold *</label>
              <input
                type="number"
                name="minThreshold"
                value={formData.minThreshold}
                onChange={handleChange}
                min={0}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block mb-2 text-sm font-semibold text-white">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={2}
              className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
            />
          </div>
          <button
            type="submit"
            className="mt-4 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Add Item
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => {
          const isLowStock = item.quantity <= item.minThreshold;
          return (
            <div key={item.id} className={`glass-diamond p-6 rounded-xl shadow-lg border-2 ${isLowStock ? 'border-red-300' : 'border-gray-100'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white text-lg font-bold">{item.name}</h4>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-xs font-semibold">
                    {item.category}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(item.id, item.name)}
                  className="text-white0 hover:text-red-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="space-y-2">
                <div className={`p-3 rounded-lg ${isLowStock ? 'bg-red-50' : 'bg-black/30 backdrop-blur-sm'}`}>
                  <div className="text-2xl font-bold text-white">
                    {item.quantity} {item.unit}
                  </div>
                  {isLowStock && (
                    <div className="text-red-600 text-sm font-semibold mt-1">
                      ⚠️ Low Stock (Min: {item.minThreshold})
                    </div>
                  )}
                </div>
                <div>
                  <span className="font-semibold text-white">Location: </span>
                  <span className="text-white">{item.location}</span>
                </div>
                {item.lastRestocked && (
                  <div className="text-sm text-white">
                    Last restocked: {new Date(item.lastRestocked).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <div className="col-span-full text-center py-12 text-white">
            <p>No inventory items found. Add your first item!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryManagement;
