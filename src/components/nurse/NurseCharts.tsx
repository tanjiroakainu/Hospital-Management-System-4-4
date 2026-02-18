import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getNurseCheckInsOverTime } from '../../utils/chartData';

const NurseCharts: React.FC = () => {
  const { currentUser } = useAuth();
  const checkInsData = currentUser ? getNurseCheckInsOverTime(currentUser.id) : [];

  return (
    <div className="space-y-6 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Patient Check-Ins Over Time - Ups and Downs */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📈 Patient Check-Ins Trend - Ups & Downs (Last 7 Days)</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={checkInsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
            <XAxis dataKey="name" stroke="#ef4444" />
            <YAxis stroke="#ef4444" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ffffff',
                textShadow: '0 0 10px rgba(0,0,0,1)'
              }} 
            />
            <Legend />
            <Line type="monotone" dataKey="checkIns" stroke="#ef4444" strokeWidth={3} name="Check-Ins" dot={{ fill: '#ef4444', r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Check-Ins Bar Chart - Ups and Downs */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📊 Daily Patient Check-Ins - Ups & Downs</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={checkInsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
            <XAxis dataKey="name" stroke="#ef4444" />
            <YAxis stroke="#ef4444" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ffffff',
                textShadow: '0 0 10px rgba(0,0,0,1)'
              }} 
            />
            <Legend />
            <Bar dataKey="checkIns" fill="#ef4444" name="Check-Ins" />
          </BarChart>
        </ResponsiveContainer>
        </div>
      </div>
      
      {/* Weekly Activity Trend */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20 lg:col-span-2">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📉 Weekly Activity - Ups & Downs Trend</h3>
        <div className="responsive-chart-container" style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={checkInsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
            <XAxis dataKey="name" stroke="#ef4444" />
            <YAxis stroke="#ef4444" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ffffff',
                textShadow: '0 0 10px rgba(0,0,0,1)'
              }} 
            />
            <Legend />
            <Line type="monotone" dataKey="checkIns" stroke="#ef4444" strokeWidth={3} name="Check-Ins" dot={{ fill: '#ef4444', r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>
      </div>
    </div>
  );
};

export default NurseCharts;
