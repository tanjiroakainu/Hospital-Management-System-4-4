import React, { useState, useEffect } from 'react';
import { MaintenanceLog } from '../../types';
import { getMaintenanceLogs, saveMaintenanceLog, deleteMaintenanceLog } from '../../utils/maintenanceLogStorage';
import { saveActivityLog } from '../../utils/activityLogStorage';
import { useAuth } from '../../context/AuthContext';

const MaintenanceLogs: React.FC = () => {
  const { currentUser } = useAuth();
  const [logs, setLogs] = useState<MaintenanceLog[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'other' as MaintenanceLog['type'],
    priority: 'medium' as MaintenanceLog['priority'],
    status: 'completed' as MaintenanceLog['status'],
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = () => {
    const allLogs = getMaintenanceLogs();
    setLogs(allLogs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const log: MaintenanceLog = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      type: formData.type,
      priority: formData.priority,
      status: formData.status,
      assignedTo: currentUser.id,
      notes: formData.notes || undefined,
      createdAt: new Date().toISOString(),
    };

    saveMaintenanceLog(log);
    
    saveActivityLog({
      id: Date.now().toString(),
      userId: currentUser.id,
      userRole: currentUser.role,
      action: 'Maintenance Log Created',
      details: `Created maintenance log: ${log.title}`,
      timestamp: new Date().toISOString(),
    });

    setSuccess('Maintenance log created successfully!');
    setShowAddForm(false);
    setFormData({ title: '', description: '', type: 'other', priority: 'medium', status: 'completed', notes: '' });
    loadLogs();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this maintenance log?')) {
      deleteMaintenanceLog(id);
      loadLogs();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'scheduled': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Maintenance Logs</h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Log'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h4 className="text-white mb-4 text-xl font-bold">New Maintenance Log</h4>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              >
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all"
            >
              Create Log
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {logs.map(log => (
          <div key={log.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{log.title}</h4>
                <p className="text-white text-sm mt-1">Assigned to: {log.assignedTo || 'Unassigned'}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(log.status)}`}>
                  {log.status}
                </span>
                <button
                  onClick={() => handleDelete(log.id)}
                  className="text-white0 hover:text-red-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            <p className="text-white mb-2">{log.description}</p>
            {log.notes && (
              <div className="mt-2 pt-2 border-t border-red-500/30">
                <span className="font-semibold text-white">Notes: </span>
                <span className="text-white">{log.notes}</span>
              </div>
            )}
            <p className="text-sm text-white mt-4">
              Created: {new Date(log.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No maintenance logs found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaintenanceLogs;
