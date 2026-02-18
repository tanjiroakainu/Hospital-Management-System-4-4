import React, { useState, useEffect } from 'react';
import { getSystemSettings, saveSystemSettings } from '../../utils/settingsStorage';
import type { SystemSettings } from '../../types';
import { saveActivityLog } from '../../utils/activityLogStorage';
import { useAuth } from '../../context/AuthContext';

const SystemSettings: React.FC = () => {
  const { currentUser } = useAuth();
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setSettings(getSystemSettings());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!settings) return;
    
    if (e.target.name === 'workingHours.start' || e.target.name === 'workingHours.end') {
      const child = e.target.name.split('.')[1];
      const currentHours = settings.workingHours || '09:00-17:00';
      const [start, end] = currentHours.split('-');
      const newHours = child === 'start' 
        ? `${e.target.value}-${end || '17:00'}`
        : `${start || '09:00'}-${e.target.value}`;
      setSettings({
        ...settings,
        workingHours: newHours,
      });
    } else {
      setSettings({
        ...settings,
        [e.target.name]: e.target.type === 'number' ? parseInt(e.target.value) : e.target.value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings || !currentUser) return;

    saveSystemSettings(settings);
    
    // Log activity
    saveActivityLog({
      id: Date.now().toString(),
      userId: currentUser.id,
      userRole: currentUser.role,
      action: 'System Settings Updated',
      details: 'Updated AzureVault system settings',
      timestamp: new Date().toISOString(),
    });

    setSuccess('Settings saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  if (!settings) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <h3 className="text-white mb-8 text-2xl font-bold text-diamond-red animate-red-glow">System Settings</h3>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-diamond rounded-xl shadow-lg p-8 border border-red-500/20">
        <div className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-semibold text-white">Hospital Name *</label>
            <input
              type="text"
              name="hospitalName"
              value={settings.hospitalName}
              onChange={handleChange}
              className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-white">Address *</label>
            <input
              type="text"
              name="address"
              value={settings.address}
              onChange={handleChange}
              className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Phone *</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Email *</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Working Hours Start *</label>
              <input
                type="time"
                name="workingHours.start"
                value={settings.workingHours?.split('-')[0] || '09:00'}
                onChange={handleChange}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Working Hours End *</label>
              <input
                type="time"
                name="workingHours.end"
                value={settings.workingHours?.split('-')[1] || '17:00'}
                onChange={handleChange}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Appointment Duration (minutes) *</label>
              <input
                type="number"
                name="appointmentDuration"
                value={settings.appointmentDuration}
                onChange={handleChange}
                min={15}
                max={120}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Max Appointments Per Day *</label>
              <input
                type="number"
                name="appointmentDuration"
                value={settings.appointmentDuration}
                onChange={handleChange}
                min={1}
                max={100}
                className="w-full p-3 bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg text-base font-semibold cursor-pointer hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};

export default SystemSettings;
