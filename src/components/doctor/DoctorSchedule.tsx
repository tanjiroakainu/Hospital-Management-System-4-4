import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import type { DoctorSchedule } from '../../types';
import { getSchedulesByDoctorId, saveSchedule, deleteSchedule } from '../../utils/scheduleStorage';

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const DoctorSchedule: React.FC = () => {
  const { currentUser } = useAuth();
  const [schedules, setSchedules] = useState<DoctorSchedule[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    dayOfWeek: '1',
    startTime: '',
    endTime: '',
    isAvailable: true,
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadSchedules();
    }
  }, [currentUser]);

  const loadSchedules = () => {
    if (currentUser) {
      setSchedules(getSchedulesByDoctorId(currentUser.id));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const schedule: DoctorSchedule = {
      id: Date.now().toString(),
      doctorId: currentUser.id,
      dayOfWeek: parseInt(formData.dayOfWeek),
      startTime: formData.startTime,
      endTime: formData.endTime,
      isAvailable: formData.isAvailable,
    };

    saveSchedule(schedule);
    setSuccess('Schedule added successfully!');
    setShowAddForm(false);
    setFormData({ dayOfWeek: '1', startTime: '', endTime: '', isAvailable: true });
    loadSchedules();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      deleteSchedule(id);
      loadSchedules();
    }
  };

  const getDaySchedules = (dayOfWeek: number) => {
    return schedules.filter(s => s.dayOfWeek === dayOfWeek);
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-bold text-diamond-red animate-red-glow">My Schedule</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base touch-target"
        >
          {showAddForm ? 'Cancel' : 'Add Schedule'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg mb-4 sm:mb-6 md:mb-8 border border-red-500/20">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Schedule Entry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Day of Week *</label>
              <select
                name="dayOfWeek"
                value={formData.dayOfWeek}
                onChange={handleChange}
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
                required
              >
                {DAYS_OF_WEEK.map((day, index) => (
                  <option key={index} value={index}>
                    {day}
                  </option>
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
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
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
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
                required
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                  className="w-5 h-5 text-red-600 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm font-semibold text-white">Available</span>
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
          >
            Add Schedule
          </button>
        </form>
      )}

      <div className="space-y-4">
        {DAYS_OF_WEEK.map((day, index) => {
          const daySchedules = getDaySchedules(index);
          return (
            <div key={index} className="glass-diamond rounded-xl shadow-lg border border-red-500/20 p-6">
              <h4 className="text-white text-xl font-extrabold mb-4" style={{ textShadow: '0 0 25px rgba(0,0,0,1), 0 0 35px rgba(0,0,0,1), 0 0 45px rgba(0,0,0,0.95), 0 4px 15px rgba(0,0,0,1), 0 3px 10px rgba(0,0,0,1)' }}>{day}</h4>
              {daySchedules.length > 0 ? (
                <div className="space-y-2">
                  {daySchedules.map(schedule => (
                    <div key={schedule.id} className="flex justify-between items-center p-3 bg-black/30 backdrop-blur-sm rounded-lg">
                      <div>
                        <span className="font-semibold text-white">
                          {schedule.startTime} - {schedule.endTime}
                        </span>
                        <span className={`ml-3 px-2 py-1 rounded-full text-xs ${
                          schedule.isAvailable 
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                            : 'bg-red-500/20 text-white border border-red-500/30'
                        }`}>
                          {schedule.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDelete(schedule.id)}
                        className="text-white hover:text-red-400 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white text-base font-semibold" style={{ textShadow: '0 0 20px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.95), 0 3px 12px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,1)' }}>No schedule entries for this day.</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DoctorSchedule;
