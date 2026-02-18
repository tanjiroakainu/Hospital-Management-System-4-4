import React, { useState, useEffect } from 'react';
import { Bed } from '../../types';
import { getBeds, saveBed, updateBed, deleteBed } from '../../utils/bedStorage';

const BedManagement: React.FC = () => {
  const [beds, setBeds] = useState<Bed[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    bedNumber: '',
    roomNumber: '',
    floor: '',
    department: '',
    type: 'standard' as Bed['type'],
    status: 'available' as Bed['status'],
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadBeds();
  }, []);

  const loadBeds = () => {
    setBeds(getBeds());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bed: Bed = {
      id: Date.now().toString(),
      ...formData,
    };
    saveBed(bed);
    loadBeds();
    setShowForm(false);
    setFormData({ bedNumber: '', roomNumber: '', floor: '', department: '', type: 'standard', status: 'available' });
    setSuccess('Bed added successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleStatusUpdate = (id: string, status: Bed['status']) => {
    updateBed(id, { status });
    loadBeds();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this bed?')) {
      deleteBed(id);
      loadBeds();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'occupied': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'maintenance': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'reserved': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Bed Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'Add Bed'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Add New Bed</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <input name="bedNumber" value={formData.bedNumber} onChange={handleChange} placeholder="Bed Number" className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            <input name="roomNumber" value={formData.roomNumber} onChange={handleChange} placeholder="Room Number" className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            <input name="floor" value={formData.floor} onChange={handleChange} placeholder="Floor" className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            <input name="department" value={formData.department} onChange={handleChange} placeholder="Department" className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            <select name="type" value={formData.type} onChange={handleChange} className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500">
              <option value="standard">Standard</option>
              <option value="private">Private</option>
              <option value="icu">ICU</option>
              <option value="isolation">Isolation</option>
            </select>
            <select name="status" value={formData.status} onChange={handleChange} className="p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500">
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
              <option value="reserved">Reserved</option>
            </select>
            <button type="submit" className="md:col-span-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
              Add Bed
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {beds.map(bed => (
          <div key={bed.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-white text-base sm:text-lg font-bold">Bed {bed.bedNumber}</h4>
                <p className="text-sm text-white">Room {bed.roomNumber}, Floor {bed.floor}</p>
              </div>
              <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getStatusColor(bed.status)}`}>
                {bed.status}
              </span>
            </div>
            <p className="text-sm text-white mb-2">{bed.department} - {bed.type}</p>
            <div className="flex gap-2">
              <select
                value={bed.status}
                onChange={(e) => handleStatusUpdate(bed.id, e.target.value as Bed['status'])}
                className="flex-1 px-2 sm:px-3 py-1.5 text-xs sm:text-sm border border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
                <option value="reserved">Reserved</option>
              </select>
              <button
                onClick={() => handleDelete(bed.id)}
                className="px-2 sm:px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs sm:text-sm hover:bg-red-600 transition-all touch-manipulation"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {beds.length === 0 && (
          <div className="col-span-full text-center py-8 sm:py-12 text-white">
            <p>No beds found. Add your first bed above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BedManagement;
