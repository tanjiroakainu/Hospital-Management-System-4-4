import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Doctor, Appointment } from '../../types';
import { getUsersByRole } from '../../utils/storage';
import { saveAppointment, getAppointmentsByPatientId, getAppointmentsByDoctorId } from '../../utils/appointmentStorage';

const BookAppointment: React.FC = () => {
  const { currentUser } = useAuth();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const allDoctors = getUsersByRole('doctor') as Doctor[];
    setDoctors(allDoctors);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentUser) return;

    // Check if patient already has an appointment at this time
    const existingAppointments = getAppointmentsByPatientId(currentUser.id);
    const conflictingAppointment = existingAppointments.find(
      apt => apt.appointmentDate === formData.appointmentDate && 
             apt.appointmentTime === formData.appointmentTime &&
             apt.status !== 'cancelled'
    );

    if (conflictingAppointment) {
      setError('You already have an appointment at this time');
      return;
    }

    // Check if doctor already has an appointment at this time
    const doctorAppointments = getAppointmentsByDoctorId(formData.doctorId);
    const doctorConflict = doctorAppointments.find(
      (apt: Appointment) => apt.appointmentDate === formData.appointmentDate && 
             apt.appointmentTime === formData.appointmentTime &&
             apt.status !== 'cancelled'
    );

    if (doctorConflict) {
      setError('Doctor is not available at this time');
      return;
    }

    const appointment: Appointment = {
      id: Date.now().toString(),
      patientId: currentUser.id,
      doctorId: formData.doctorId,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      reason: formData.reason,
      status: 'scheduled',
    };

    saveAppointment(appointment);
    setSuccess('Appointment booked successfully!');
    setFormData({
      doctorId: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
    });
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="max-w-7xl w-full mx-auto my-8 p-8 glass-diamond rounded-lg shadow-md">
      <h2 className="text-white mb-6 text-2xl font-bold">Book Appointment</h2>
      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}
      {error && <div className="p-4 bg-red-500/20 text-white border border-red-500/30 rounded mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label htmlFor="doctorId" className="mb-2 text-white font-medium">Select Doctor *</label>
          <select
            id="doctorId"
            name="doctorId"
            value={formData.doctorId}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            required
          >
            <option value="">Choose a doctor...</option>
            {doctors.map(doctor => (
              <option key={doctor.id} value={doctor.id}>
                Dr. {doctor.name} - {doctor.specialization} ({doctor.department})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="appointmentDate" className="mb-2 text-white font-medium">Date *</label>
            <input
              type="date"
              id="appointmentDate"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              min={getMinDate()}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="appointmentTime" className="mb-2 text-white font-medium">Time *</label>
            <input
              type="time"
              id="appointmentTime"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="reason" className="mb-2 text-white font-medium">Reason for Visit *</label>
          <textarea
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows={4}
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            required
            placeholder="Describe your symptoms or reason for the appointment..."
          />
        </div>

        <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer mt-4 hover:bg-blue-600 transition-colors">
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;
