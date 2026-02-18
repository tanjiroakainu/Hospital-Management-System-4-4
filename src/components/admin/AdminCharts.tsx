import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getAppointmentsOverTime, getUserGrowthData, getAppointmentsByStatus } from '../../utils/chartData';

const COLORS = ['#ef4444', '#dc2626', '#991b1b', '#7f1d1d'];

const AdminCharts: React.FC = () => {
  const appointmentsData = getAppointmentsOverTime();
  const userGrowthData = getUserGrowthData();
  const statusData = getAppointmentsByStatus();

  return (
    <div className="space-y-6 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Appointments Over Time - Ups and Downs Trend */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📈 Appointments Trend - Ups & Downs (Last 7 Days)</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={appointmentsData}>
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
            <Line type="monotone" dataKey="scheduled" stroke="#ef4444" strokeWidth={3} name="Scheduled" dot={{ fill: '#ef4444', r: 5 }} />
            <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={3} name="Completed" dot={{ fill: '#10b981', r: 5 }} />
            <Line type="monotone" dataKey="cancelled" stroke="#f59e0b" strokeWidth={3} name="Cancelled" dot={{ fill: '#f59e0b', r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* User Growth - Ups and Downs */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📊 User Growth - Ups & Downs (Last 12 Months)</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={userGrowthData}>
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
            <Line type="monotone" dataKey="users" stroke="#ef4444" strokeWidth={3} name="Total Users" dot={{ fill: '#ef4444', r: 5 }} />
            <Line type="monotone" dataKey="newUsers" stroke="#dc2626" strokeWidth={3} name="New Users" dot={{ fill: '#dc2626', r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Appointments by Status */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">Appointments by Status</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                border: '1px solid rgba(239, 68, 68, 0.5)',
                borderRadius: '8px',
                color: '#ef4444'
              }} 
            />
          </PieChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Total Appointments Bar Chart - Ups and Downs */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📉 Daily Appointments - Ups & Downs</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={appointmentsData}>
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
            <Bar dataKey="total" fill="#ef4444" name="Total Appointments" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Weekly Trend Line Chart */}
      <div className="glass-diamond p-4 sm:p-6 rounded-xl shadow-lg border border-red-500/20">
        <h3 className="text-white mb-4 text-lg sm:text-xl font-bold">📈 Weekly Trend - Ups & Downs</h3>
        <div className="responsive-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={appointmentsData}>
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
            <Line type="monotone" dataKey="total" stroke="#ef4444" strokeWidth={3} name="Total" dot={{ fill: '#ef4444', r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>
      </div>
    </div>
  );
};

export default AdminCharts;
