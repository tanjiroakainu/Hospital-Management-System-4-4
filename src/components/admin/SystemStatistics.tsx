import React, { useState, useEffect } from 'react';
import { getSystemStats } from '../../utils/systemStats';
import { SystemStats } from '../../types';

const SystemStatistics: React.FC = () => {
  const [stats, setStats] = useState<SystemStats | null>(null);

  useEffect(() => {
    setStats(getSystemStats());
  }, []);

  if (!stats) {
    return <div className="text-center py-8">Loading statistics...</div>;
  }

  return (
    <div className="p-8 animate-fadeIn">
      <h3 className="text-white mb-8 text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">System Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-red-600 mb-2">{stats.totalUsers}</div>
          <div className="text-white font-medium">Total Users</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-red-600 mb-2">{stats.totalDoctors}</div>
          <div className="text-white font-medium">Doctors</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-red-600 mb-2">{stats.totalNurses}</div>
          <div className="text-white font-medium">Nurses</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-orange-600 mb-2">{stats.totalPatients}</div>
          <div className="text-white font-medium">Patients</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-indigo-600 mb-2">{stats.totalAppointments}</div>
          <div className="text-white font-medium">Total Appointments</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-cyan-600 mb-2">{stats.scheduledAppointments}</div>
          <div className="text-white font-medium">Scheduled</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-emerald-600 mb-2">{stats.completedAppointments}</div>
          <div className="text-white font-medium">Completed</div>
        </div>
        <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-4xl font-bold text-red-600 mb-2">{stats.cancelledAppointments}</div>
          <div className="text-white font-medium">Cancelled</div>
        </div>
      </div>
    </div>
  );
};

export default SystemStatistics;
