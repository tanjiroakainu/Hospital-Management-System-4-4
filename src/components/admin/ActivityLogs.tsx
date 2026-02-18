import React, { useState, useEffect } from 'react';
import { getRecentActivityLogs } from '../../utils/activityLogStorage';
import { ActivityLog } from '../../types';

const ActivityLogs: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filter, setFilter] = useState<'all' | 'admin' | 'doctor' | 'nurse' | 'patient'>('all');

  useEffect(() => {
    loadLogs();
  }, [filter]);

  const loadLogs = () => {
    let allLogs = getRecentActivityLogs(100);
    
    if (filter !== 'all') {
      allLogs = allLogs.filter(log => log.userRole === filter);
    }
    
    setLogs(allLogs);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'doctor': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'nurse': return 'bg-purple-500/20 text-purple-300 border border-purple-500/30';
      case 'patient': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-white text-2xl font-bold text-diamond-red animate-red-glow">Activity Logs</h3>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="doctor">Doctor</option>
          <option value="nurse">Nurse</option>
          <option value="patient">Patient</option>
        </select>
      </div>

      <div className="glass-diamond rounded-xl shadow-lg border border-red-500/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-black/30 backdrop-blur-sm">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Timestamp</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">User Role</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Action</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-500/20">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-black/30 backdrop-blur-sm transition-colors">
                  <td className="px-6 py-4 text-sm text-white">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${getRoleColor(log.userRole)}`}>
                      {log.userRole}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{log.action}</td>
                  <td className="px-6 py-4 text-sm text-white">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {logs.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No activity logs found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
