import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AppointmentReminder, Appointment } from '../../types';
import { getRemindersByPatientId, saveReminder } from '../../utils/reminderStorage';
import { getAppointmentsByPatientId } from '../../utils/appointmentStorage';

const AppointmentReminders: React.FC = () => {
  const { currentUser } = useAuth();
  const [reminders, setReminders] = useState<AppointmentReminder[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    appointmentId: '',
    reminderDate: '',
    reminderTime: '',
    method: 'email' as AppointmentReminder['method'],
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadReminders();
      loadAppointments();
    }
  }, [currentUser]);

  const loadReminders = () => {
    if (currentUser) {
      const patientReminders = getRemindersByPatientId(currentUser.id);
      setReminders(patientReminders.sort((a, b) => new Date(`${a.reminderDate}T${a.reminderTime}`).getTime() - new Date(`${b.reminderDate}T${b.reminderTime}`).getTime()));
    }
  };

  const loadAppointments = () => {
    if (currentUser) {
      const patientAppointments = getAppointmentsByPatientId(currentUser.id);
      setAppointments(patientAppointments.filter(apt => apt.status === 'scheduled'));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.appointmentId) return;

    const reminder: AppointmentReminder = {
      id: Date.now().toString(),
      appointmentId: formData.appointmentId,
      patientId: currentUser.id,
      reminderDate: formData.reminderDate,
      reminderTime: formData.reminderTime,
      method: formData.method,
      sent: false,
      createdAt: new Date().toISOString(),
    };

    saveReminder(reminder);
    setSuccess('Reminder created successfully!');
    setShowAddForm(false);
    setFormData({
      appointmentId: '',
      reminderDate: '',
      reminderTime: '',
      method: 'email',
    });
    loadReminders();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'failed': return 'bg-red-500/20 text-white border border-red-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Appointment Reminders</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Set Reminder'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Reminder</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Appointment *</label>
              <select
                name="appointmentId"
                value={formData.appointmentId}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                required
              >
                <option value="">Choose an appointment...</option>
                {appointments.map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {new Date(apt.appointmentDate).toLocaleDateString()} at {apt.appointmentTime} - {apt.reason}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Reminder Date *</label>
                <input
                  type="date"
                  name="reminderDate"
                  value={formData.reminderDate}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Reminder Time *</label>
                <input
                  type="time"
                  name="reminderTime"
                  value={formData.reminderTime}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Reminder Method *</label>
              <select
                name="method"
                value={formData.method}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                required
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="both">Both</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all"
            >
              Set Reminder
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {reminders.map(reminder => {
          const appointment = appointments.find(apt => apt.id === reminder.appointmentId);
          return (
            <div key={reminder.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white text-lg font-bold">
                    {appointment ? new Date(appointment.appointmentDate).toLocaleDateString() : 'Unknown Date'}
                  </h4>
                  <p className="text-white text-sm">
                    Reminder: {new Date(`${reminder.reminderDate}T${reminder.reminderTime}`).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(reminder.sent ? 'sent' : 'pending')}`}>
                    {reminder.sent ? 'sent' : 'pending'}
                  </span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-semibold uppercase">
                    {reminder.method}
                  </span>
                </div>
              </div>
              {appointment && (
                <div>
                  <span className="font-semibold text-white">Appointment: </span>
                  <span className="text-white">
                    {appointment.appointmentTime} - {appointment.reason}
                  </span>
                </div>
              )}
              {reminder.sentAt && (
                <p className="text-sm text-white mt-2">
                  Sent: {new Date(reminder.sentAt).toLocaleString()}
                </p>
              )}
            </div>
          );
        })}
        {reminders.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No reminders set. Create a reminder for your upcoming appointments!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentReminders;
