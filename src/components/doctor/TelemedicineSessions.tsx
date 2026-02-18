import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { TelemedicineSession } from '../../types';
import { getTelemedicineSessionsByDoctorId, saveTelemedicineSession, updateTelemedicineSessionStatus } from '../../utils/telemedicineStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';
import { Patient } from '../../types';

const TelemedicineSessions: React.FC = () => {
  const { currentUser } = useAuth();
  const [sessions, setSessions] = useState<TelemedicineSession[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    appointmentId: '',
    sessionDate: '',
    sessionTime: '',
    meetingLink: '',
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      loadSessions();
    }
  }, [currentUser]);

  const loadSessions = () => {
    if (currentUser) {
      const doctorSessions = getTelemedicineSessionsByDoctorId(currentUser.id);
      setSessions(doctorSessions.sort((a, b) => new Date(`${b.sessionDate}T${b.sessionTime}`).getTime() - new Date(`${a.sessionDate}T${a.sessionTime}`).getTime()));
    }
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id).filter(apt => apt.status === 'scheduled') : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.appointmentId) return;

    const appointment = appointments.find(apt => apt.id === formData.appointmentId);
    if (!appointment) return;

    const session: TelemedicineSession = {
      id: Date.now().toString(),
      appointmentId: formData.appointmentId,
      patientId: appointment.patientId,
      doctorId: currentUser.id,
      sessionDate: formData.sessionDate,
      sessionTime: formData.sessionTime,
      status: 'scheduled',
      meetingLink: formData.meetingLink,
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };

    saveTelemedicineSession(session);
    setShowAddForm(false);
    setFormData({ appointmentId: '', sessionDate: '', sessionTime: '', meetingLink: '', notes: '' });
    loadSessions();
  };

  const handleStatusChange = (id: string, status: TelemedicineSession['status']) => {
    updateTelemedicineSessionStatus(id, status);
    loadSessions();
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getStatusColor = (status: TelemedicineSession['status']) => {
    switch (status) {
      case 'scheduled': return 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30';
      case 'in-progress': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'completed': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'cancelled': return 'bg-red-500/20 text-white border border-red-500/30';
      default: return 'bg-gray-500/20 text-white border border-gray-500/30';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Telemedicine Sessions</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Schedule Session'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Schedule Telemedicine Session</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Appointment</label>
              <select
                name="appointmentId"
                value={formData.appointmentId}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              >
                <option value="">Select Appointment</option>
                {appointments.map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {getPatientName(apt.patientId)} - {apt.appointmentDate} {apt.appointmentTime}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Session Date</label>
                <input
                  type="date"
                  name="sessionDate"
                  value={formData.sessionDate}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Session Time</label>
                <input
                  type="time"
                  name="sessionTime"
                  value={formData.sessionTime}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Meeting Link</label>
              <input
                type="url"
                name="meetingLink"
                value={formData.meetingLink}
                onChange={handleChange}
                placeholder="https://meet.example.com/..."
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Schedule Session
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {sessions.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No telemedicine sessions found
          </div>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {getPatientName(session.patientId)}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </div>
                  <p className="text-white mb-2">
                    Date: {session.sessionDate} at {session.sessionTime}
                  </p>
                  {session.meetingLink && (
                    <a
                      href={session.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 underline text-sm sm:text-base"
                    >
                      Join Meeting
                    </a>
                  )}
                  {session.notes && (
                    <p className="text-white mt-2 text-sm sm:text-base">{session.notes}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  {session.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(session.id, 'in-progress')}
                        className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-lg hover:bg-blue-500/30 transition-all"
                      >
                        Start
                      </button>
                      <button
                        onClick={() => handleStatusChange(session.id, 'cancelled')}
                        className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {session.status === 'in-progress' && (
                    <button
                      onClick={() => handleStatusChange(session.id, 'completed')}
                      className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-green-500/20 text-green-300 border border-green-500/30 rounded-lg hover:bg-green-500/30 transition-all"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TelemedicineSessions;
