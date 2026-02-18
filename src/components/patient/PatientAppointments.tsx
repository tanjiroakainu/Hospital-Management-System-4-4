import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Appointment, Doctor } from '../../types';
import { getAppointmentsByPatientId, updateAppointmentStatus } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const PatientAppointments: React.FC = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    if (currentUser) {
      loadAppointments();
    }
  }, [currentUser]);

  const loadAppointments = () => {
    if (currentUser) {
      const patientAppointments = getAppointmentsByPatientId(currentUser.id);
      setAppointments(patientAppointments.sort((a, b) => {
        const dateA = new Date(`${a.appointmentDate}T${a.appointmentTime}`);
        const dateB = new Date(`${b.appointmentDate}T${b.appointmentTime}`);
        return dateB.getTime() - dateA.getTime();
      }));
    }
  };

  const handleCancel = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      updateAppointmentStatus(id, 'cancelled');
      loadAppointments();
    }
  };

  const getDoctorName = (doctorId: string): string => {
    const doctor = getUserById(doctorId) as Doctor;
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor';
  };

  const getStatusBadge = (status: Appointment['status']) => {
    const statusClasses = {
      scheduled: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
      completed: 'bg-green-500/20 text-green-300 border border-green-500/30',
      cancelled: 'bg-red-500/20 text-white border border-red-500/30',
    };
    return <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusClasses[status]}`}>{status}</span>;
  };

  const upcomingAppointments = appointments.filter(apt => 
    apt.status === 'scheduled' && 
    new Date(`${apt.appointmentDate}T${apt.appointmentTime}`) >= new Date()
  );

  const pastAppointments = appointments.filter(apt => 
    apt.status === 'completed' || 
    apt.status === 'cancelled' ||
    (apt.status === 'scheduled' && new Date(`${apt.appointmentDate}T${apt.appointmentTime}`) < new Date())
  );

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <h2 className="text-white mb-8 text-2xl font-bold">My Appointments</h2>

      {upcomingAppointments.length > 0 && (
        <div className="mb-12">
          <h3 className="text-blue-500 mb-4 pb-2 border-b-2 border-red-500/30 text-xl font-semibold">Upcoming Appointments</h3>
          <div className="flex flex-col gap-4">
            {upcomingAppointments.map(appointment => (
              <div key={appointment.id} className="glass-diamond p-6 rounded-lg shadow-md flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white text-lg font-semibold m-0">{getDoctorName(appointment.doctorId)}</h4>
                    {getStatusBadge(appointment.status)}
                  </div>
                  <p className="text-white font-medium my-2">
                    {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-white my-1">Time: {appointment.appointmentTime}</p>
                  <p className="text-white mt-2 italic">Reason: {appointment.reason}</p>
                </div>
                {appointment.status === 'scheduled' && (
                  <button
                    onClick={() => handleCancel(appointment.id)}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white border-none rounded cursor-pointer text-sm hover:bg-red-600 transition-colors ml-4"
                  >
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {pastAppointments.length > 0 && (
        <div className="mb-12">
          <h3 className="text-blue-500 mb-4 pb-2 border-b-2 border-red-500/30 text-xl font-semibold">Past Appointments</h3>
          <div className="flex flex-col gap-4">
            {pastAppointments.map(appointment => (
              <div key={appointment.id} className="glass-diamond p-6 rounded-lg shadow-md">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white text-lg font-semibold m-0">{getDoctorName(appointment.doctorId)}</h4>
                    {getStatusBadge(appointment.status)}
                  </div>
                  <p className="text-white font-medium my-2">
                    {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-white my-1">Time: {appointment.appointmentTime}</p>
                  <p className="text-white mt-2 italic">Reason: {appointment.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {appointments.length === 0 && (
        <div className="text-center py-12 text-white">
          <p className="my-2">You don't have any appointments yet.</p>
          <p className="my-2">Book your first appointment to get started!</p>
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;
