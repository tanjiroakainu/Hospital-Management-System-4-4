import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getPatientAppointmentsOverTime, getPatientHealthTrends } from '../../utils/chartData';

const PatientCharts: React.FC = () => {
  const { currentUser } = useAuth();
  const appointmentsData = currentUser ? getPatientAppointmentsOverTime(currentUser.id) : [];
  const healthData = currentUser ? getPatientHealthTrends(currentUser.id) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-8">
      {/* Appointments Over Time */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">My Appointments Trend (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={appointmentsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
            <XAxis dataKey="name" stroke="#ef4444" />
            <YAxis stroke="#ef4444" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ef4444'
              }} 
            />
            <Legend />
            <Line type="monotone" dataKey="appointments" stroke="#ef4444" strokeWidth={2} name="Appointments" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Appointments Bar Chart */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">Daily Appointments</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={appointmentsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
            <XAxis dataKey="name" stroke="#ef4444" />
            <YAxis stroke="#ef4444" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ef4444'
              }} 
            />
            <Legend />
            <Bar dataKey="appointments" fill="#ef4444" name="Appointments" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Health Trends */}
      {healthData.length > 0 && (
        <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20 lg:col-span-2">
          <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">Health Trends (Vital Signs)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={healthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#7f1d1d" opacity={0.3} />
              <XAxis dataKey="name" stroke="#ef4444" />
              <YAxis stroke="#ef4444" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                  border: '1px solid rgba(239, 68, 68, 0.5)',
                  borderRadius: '8px',
                  color: '#ef4444'
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="heartRate" stroke="#ef4444" strokeWidth={2} name="Heart Rate (bpm)" />
              <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} name="Temperature (°F)" />
              <Line type="monotone" dataKey="bloodPressure" stroke="#10b981" strokeWidth={2} name="Blood Pressure (systolic)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default PatientCharts;
