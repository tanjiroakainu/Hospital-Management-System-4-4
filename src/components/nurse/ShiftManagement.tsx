import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shift } from '../../types';
import { getShiftsByNurseId, saveShift, deleteShift } from '../../utils/shiftStorage';
import { getUsersByRole } from '../../utils/storage';
import { Doctor } from '../../types';

const ShiftManagement: React.FC = () => {
  const { currentUser } = useAuth();
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    endTime: '',
    department: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadShifts();
    }
  }, [currentUser]);

  const loadShifts = () => {
    if (currentUser) {
      const nurseShifts = getShiftsByNurseId(currentUser.id);
      setShifts(nurseShifts.sort((a, b) => new Date(`${a.startDate}T${a.startTime}`).getTime() - new Date(`${b.startDate}T${b.startTime}`).getTime()));
    }
  };

  const doctors = getUsersByRole('doctor') as Doctor[];
  const departments = Array.from(new Set(doctors.map(d => d.department)));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const shift: Shift = {
      id: Date.now().toString(),
      nurseId: currentUser.id,
      startDate: formData.date,
      startTime: formData.startTime,
      endDate: formData.date,
      endTime: formData.endTime,
      type: 'day',
      status: 'scheduled',
    };

    saveShift(shift);
    setSuccess('Shift scheduled successfully!');
    setShowAddForm(false);
    setFormData({ date: '', startTime: '', endTime: '', department: '' });
    loadShifts();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this shift?')) {
      deleteShift(id);
      loadShifts();
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">My Shifts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Shift'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Shift</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              >
                <option value="">Select department...</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Start Time *</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">End Time *</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Schedule Shift
          </button>
        </form>
      )}

      <div className="space-y-4">
        {shifts.map(shift => (
          <div key={shift.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">
                  {new Date(shift.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </h4>
                <p className="text-white text-sm">
                  {shift.startTime} - {shift.endTime}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  shift.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                  shift.status === 'scheduled' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  'bg-red-500/20 text-white border border-red-500/30'
                }`}>
                  {shift.status}
                </span>
                <button
                  onClick={() => handleDelete(shift.id)}
                  className="text-white0 hover:text-red-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            <div>
              <span className="font-semibold text-white">Department: </span>
              <span className="text-white">N/A</span>
            </div>
          </div>
        ))}
        {shifts.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No shifts scheduled.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShiftManagement;
