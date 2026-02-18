import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SystemAlert } from '../../types';
import { getSystemAlerts, saveSystemAlert, acknowledgeAlert, deleteSystemAlert } from '../../utils/systemAlertStorage';

const SystemAlerts: React.FC = () => {
  const { currentUser } = useAuth();
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'security' | 'performance' | 'maintenance' | 'critical'>('all');
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'security' as SystemAlert['type'],
    severity: 'medium' as SystemAlert['severity'],
  });

  useEffect(() => {
    loadAlerts();
  }, [filterType]);

  const loadAlerts = () => {
    let allAlerts = getSystemAlerts();
    if (filterType !== 'all') {
      allAlerts = allAlerts.filter(a => a.type === filterType);
    }
    setAlerts(allAlerts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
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

    const alert: SystemAlert = {
      id: Date.now().toString(),
      title: formData.title,
      message: formData.message,
      type: formData.type,
      severity: formData.severity,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    saveSystemAlert(alert);
    setShowAddForm(false);
    setFormData({ title: '', message: '', type: 'security', severity: 'medium' });
    loadAlerts();
  };

  const handleAcknowledge = (id: string) => {
    if (currentUser) {
      acknowledgeAlert(id, currentUser.id);
      loadAlerts();
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this alert?')) {
      deleteSystemAlert(id);
      loadAlerts();
    }
  };

  const getSeverityColor = (severity: SystemAlert['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-gray-500/20 text-white border border-gray-500/30';
    }
  };

  const getTypeColor = (type: SystemAlert['type']) => {
    switch (type) {
      case 'security': return 'text-red-400';
      case 'performance': return 'text-yellow-400';
      case 'maintenance': return 'text-blue-400';
      case 'critical': return 'text-white0';
      default: return 'text-white';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">System Alerts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Create Alert'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Create New Alert</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                >
                  <option value="security">Security</option>
                  <option value="performance">Performance</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-white mb-2">Severity</label>
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Create Alert
            </button>
          </form>
        </div>
      )}

      <div className="mb-4">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as any)}
          className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
        >
          <option value="all">All Types</option>
          <option value="security">Security</option>
          <option value="performance">Performance</option>
          <option value="maintenance">Maintenance</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No alerts found
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`glass-diamond p-4 sm:p-6 rounded-xl border ${alert.isActive ? 'border-red-500/50' : 'border-red-500/20'}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white">{alert.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                    <span className={`text-sm sm:text-base font-medium ${getTypeColor(alert.type)}`}>
                      {alert.type}
                    </span>
                    {alert.isActive && (
                      <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-white mb-2">{alert.message}</p>
                  <p className="text-sm text-white">
                    Created: {new Date(alert.createdAt).toLocaleString()}
                    {alert.acknowledgedAt && (
                      <> • Acknowledged: {new Date(alert.acknowledgedAt).toLocaleString()}</>
                    )}
                  </p>
                </div>
                <div className="flex gap-2">
                  {alert.isActive && !alert.acknowledgedBy && (
                    <button
                      onClick={() => handleAcknowledge(alert.id)}
                      className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-lg hover:bg-blue-500/30 transition-all"
                    >
                      Acknowledge
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(alert.id)}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SystemAlerts;
