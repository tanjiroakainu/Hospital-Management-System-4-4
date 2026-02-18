import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Appointment, Patient } from '../../types';
import { getAppointments } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';
import { saveVitalSigns } from '../../utils/vitalSignsStorage';
import { saveCareNote } from '../../utils/careNotesStorage';

const PatientCheckIn: React.FC = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showVitalsForm, setShowVitalsForm] = useState(false);
  const [vitalsData, setVitalsData] = useState({
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    weight: '',
    height: '',
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    const allAppointments = getAppointments();
    const todayAppointments = allAppointments.filter(apt => {
      const aptDate = new Date(apt.appointmentDate);
      const today = new Date();
      return aptDate.toDateString() === today.toDateString() && apt.status === 'scheduled';
    });
    setAppointments(todayAppointments);
  };

  const handleVitalsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setVitalsData({
      ...vitalsData,
      [e.target.name]: e.target.value,
    });
  };

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedAppointment) return;

    saveVitalSigns({
      id: Date.now().toString(),
      patientId: selectedAppointment.patientId,
      nurseId: currentUser.id,
      appointmentId: selectedAppointment.id,
      date: new Date().toISOString(),
      bloodPressure: vitalsData.bloodPressure,
      heartRate: vitalsData.heartRate,
      temperature: vitalsData.temperature,
      weight: vitalsData.weight || undefined,
      height: vitalsData.height || undefined,
      notes: vitalsData.notes || undefined,
    });

    saveCareNote({
      id: Date.now().toString(),
      patientId: selectedAppointment.patientId,
      nurseId: currentUser.id,
      date: new Date().toISOString(),
      note: `Patient checked in. Vital signs recorded.`,
      type: 'check-in',
    });

    setSuccess('Patient checked in successfully!');
    setShowVitalsForm(false);
    setSelectedAppointment(null);
    setVitalsData({ bloodPressure: '', heartRate: '', temperature: '', weight: '', height: '', notes: '' });
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      <h2 className="text-white mb-4 sm:mb-6 md:mb-8 text-xl sm:text-2xl md:text-3xl font-bold">Patient Check-In</h2>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}

      {showVitalsForm && selectedAppointment ? (
        <form onSubmit={handleVitalsSubmit} className="glass-diamond p-4 sm:p-6 rounded-lg shadow-md mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">
            Check In: {getPatientName(selectedAppointment.patientId)}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div>
              <label className="block mb-2 text-white font-medium">Blood Pressure *</label>
              <input
                type="text"
                name="bloodPressure"
                value={vitalsData.bloodPressure}
                onChange={handleVitalsChange}
                placeholder="e.g., 120/80"
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Heart Rate (bpm) *</label>
              <input
                type="text"
                name="heartRate"
                value={vitalsData.heartRate}
                onChange={handleVitalsChange}
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Temperature (°F) *</label>
              <input
                type="text"
                name="temperature"
                value={vitalsData.temperature}
                onChange={handleVitalsChange}
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Weight (lbs)</label>
              <input
                type="text"
                name="weight"
                value={vitalsData.weight}
                onChange={handleVitalsChange}
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Height (in)</label>
              <input
                type="text"
                name="height"
                value={vitalsData.height}
                onChange={handleVitalsChange}
                className="w-full p-3 sm:p-3.5 text-base sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all responsive-input"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Notes</label>
            <textarea
              name="notes"
              value={vitalsData.notes}
              onChange={handleVitalsChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex gap-4">
            <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors">
              Complete Check-In
            </button>
            <button
              type="button"
              onClick={() => {
                setShowVitalsForm(false);
                setSelectedAppointment(null);
              }}
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="glass-diamond rounded-lg shadow-md p-6">
          <h3 className="text-white mb-4 text-xl font-bold">Today's Scheduled Appointments</h3>
          <div className="flex flex-col gap-4">
            {appointments.map(appointment => (
              <div key={appointment.id} className="border border-red-500/30 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-semibold">{getPatientName(appointment.patientId)}</h4>
                  <p className="text-white text-sm">Time: {appointment.appointmentTime}</p>
                  <p className="text-white text-sm">Reason: {appointment.reason}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedAppointment(appointment);
                    setShowVitalsForm(true);
                  }}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors"
                >
                  Check In
                </button>
              </div>
            ))}
            {appointments.length === 0 && (
              <div className="text-center py-8 text-white">
                <p>No scheduled appointments for today.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientCheckIn;
