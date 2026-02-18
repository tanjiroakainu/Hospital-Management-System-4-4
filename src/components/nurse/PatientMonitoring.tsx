import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PatientAlert, Patient } from '../../types';
import { getAlerts, saveAlert, resolveAlert } from '../../utils/alertStorage';
import { getUsersByRole } from '../../utils/storage';
import { getUserById } from '../../utils/storage';

const PatientMonitoring: React.FC = () => {
  const { currentUser } = useAuth();
  const [alerts, setAlerts] = useState<PatientAlert[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    type: 'other' as PatientAlert['type'],
    title: '',
    message: '',
    severity: 'medium' as PatientAlert['severity'],
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadAlerts();
    }
  }, [currentUser]);

  const loadAlerts = () => {
    const allAlerts = getAlerts();
    setAlerts(allAlerts.filter(a => !a.resolvedAt).sort((a, b) => {
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      return severityOrder[b.severity] - severityOrder[a.severity];
    }));
  };

  const patients = getUsersByRole('patient') as Patient[];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.patientId) return;

    const alert: PatientAlert = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      type: formData.type,
      message: formData.message || formData.title,
      severity: formData.severity,
      isActive: true,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString(),
    };

    saveAlert(alert);
    setSuccess('Alert created successfully!');
    setShowAddForm(false);
    setFormData({
      patientId: '',
      type: 'other',
      title: '',
      message: '',
      severity: 'medium',
    });
    loadAlerts();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleResolve = (id: string) => {
    if (currentUser && window.confirm('Mark this alert as resolved?')) {
      resolveAlert(id);
      loadAlerts();
    }
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 border-red-500 text-red-800';
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-800';
      case 'medium': return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'low': return 'bg-blue-100 border-blue-500 text-blue-800';
      default: return 'bg-black/20 backdrop-blur-sm border-gray-500 text-white';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Patient Monitoring & Alerts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Create Alert'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Patient Alert</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Patient *</label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              >
                <option value="">Choose a patient...</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Alert Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                >
                  <option value="vital">Vital Signs</option>
                  <option value="medication">Medication</option>
                  <option value="general">General</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Severity *</label>
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Create Alert
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {alerts.map(alert => (
          <div key={alert.id} className={`p-6 rounded-xl shadow-lg border-l-4 ${getSeverityColor(alert.severity)}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{getPatientName(alert.patientId)}</h4>
                <p className="text-white text-sm font-semibold">{alert.type}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getSeverityColor(alert.severity)}`}>
                  {alert.severity}
                </span>
                <button
                  onClick={() => handleResolve(alert.id)}
                  className="px-3 py-1 bg-black/30 backdrop-blur-sm text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                >
                  Resolve
                </button>
              </div>
            </div>
            <p className="text-white mb-2">{alert.message}</p>
            <p className="text-sm text-white">
              Created: {new Date(alert.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
        {alerts.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No active alerts found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientMonitoring;
