import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FollowUpAppointment } from '../../types';
import { getFollowUpsByDoctorId, saveFollowUp, updateFollowUp, deleteFollowUp } from '../../utils/followUpStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUsers } from '../../utils/storage';

const FollowUpScheduling: React.FC = () => {
  const { currentUser } = useAuth();
  const [followUps, setFollowUps] = useState<FollowUpAppointment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    originalAppointmentId: '',
    scheduledDate: '',
    scheduledTime: '',
    reason: '',
    priority: 'routine' as 'routine' | 'urgent',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadFollowUps();
    }
  }, [currentUser]);

  const loadFollowUps = () => {
    if (currentUser) {
      const doctorFollowUps = getFollowUpsByDoctorId(currentUser.id);
      setFollowUps(doctorFollowUps.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.patientId || !formData.originalAppointmentId || !formData.scheduledDate || !formData.scheduledTime || !formData.reason) {
      setError('Please fill in all required fields');
      return;
    }

    const followUp: FollowUpAppointment = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      doctorId: currentUser?.id || '',
      originalAppointmentId: formData.originalAppointmentId,
      scheduledDate: formData.scheduledDate,
      scheduledTime: formData.scheduledTime,
      reason: formData.reason,
      priority: formData.priority,
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    };

    saveFollowUp(followUp);
    loadFollowUps();
    setShowForm(false);
    setFormData({ patientId: '', originalAppointmentId: '', scheduledDate: '', scheduledTime: '', reason: '', priority: 'routine' });
    setSuccess('Follow-up appointment scheduled successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleStatusUpdate = (id: string, status: FollowUpAppointment['status']) => {
    updateFollowUp(id, { status });
    loadFollowUps();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this follow-up appointment?')) {
      deleteFollowUp(id);
      loadFollowUps();
    }
  };

  const getPatientName = (patientId: string) => {
    const users = getUsers();
    return users.find(u => u.id === patientId)?.name || 'Unknown';
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id).filter(a => a.status === 'completed') : [];
  const patients = getUsers().filter(u => u.role === 'patient' && appointments.some(a => a.patientId === u.id));

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Follow-Up Scheduling</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'Schedule Follow-Up'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}
      {error && (
        <div className="p-3 sm:p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded mb-4 sm:mb-6 animate-shake">
          {error}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Schedule Follow-Up</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Patient *</label>
                <select
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Original Appointment *</label>
                <select
                  name="originalAppointmentId"
                  value={formData.originalAppointmentId}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                >
                  <option value="">Select Appointment</option>
                  {appointments.filter(a => a.patientId === formData.patientId).map(apt => (
                    <option key={apt.id} value={apt.id}>
                      {new Date(apt.appointmentDate).toLocaleDateString()} - {apt.reason}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Follow-Up Date *</label>
                <input
                  type="date"
                  name="scheduledDate"
                  value={formData.scheduledDate}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Follow-Up Time *</label>
                <input
                  type="time"
                  name="scheduledTime"
                  value={formData.scheduledTime}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Priority *</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                >
                  <option value="routine">Routine</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Reason *</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                rows={3}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
            >
              Schedule Follow-Up
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {followUps.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No follow-up appointments scheduled.</p>
          </div>
        ) : (
          followUps.map(followUp => (
            <div key={followUp.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h4 className="text-white text-base sm:text-lg font-bold">{getPatientName(followUp.patientId)}</h4>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                      followUp.priority === 'urgent' ? 'bg-red-500/20 text-white border border-red-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {followUp.priority}
                    </span>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                      followUp.status === 'scheduled' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                      followUp.status === 'completed' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                      'bg-black/20 backdrop-blur-sm text-white'
                    }`}>
                      {followUp.status}
                    </span>
                  </div>
                  <p className="text-white text-sm mb-2">{followUp.reason}</p>
                  <p className="text-xs sm:text-sm text-white">
                    Scheduled: {new Date(followUp.scheduledDate).toLocaleDateString()} at {followUp.scheduledTime}
                  </p>
                </div>
                <div className="flex flex-col gap-2 sm:gap-3">
                  {followUp.status === 'scheduled' && (
                    <button
                      onClick={() => handleStatusUpdate(followUp.id, 'completed')}
                      className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                    >
                      Mark Completed
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(followUp.id)}
                    className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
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

export default FollowUpScheduling;
