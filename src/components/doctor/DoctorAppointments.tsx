import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Appointment, Patient } from '../../types';
import { getAppointmentsByDoctorId, updateAppointmentStatus } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const DoctorAppointments: React.FC = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    if (currentUser) {
      loadAppointments();
    }
  }, [currentUser, filterStatus]);

  const loadAppointments = () => {
    if (currentUser) {
      let doctorAppointments = getAppointmentsByDoctorId(currentUser.id);
      
      if (filterStatus !== 'all') {
        doctorAppointments = doctorAppointments.filter(apt => apt.status === filterStatus);
      }

      setAppointments(doctorAppointments.sort((a, b) => {
        const dateA = new Date(`${a.appointmentDate}T${a.appointmentTime}`);
        const dateB = new Date(`${b.appointmentDate}T${b.appointmentTime}`);
        return dateB.getTime() - dateA.getTime();
      }));
    }
  };

  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    updateAppointmentStatus(id, newStatus);
    loadAppointments();
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getPatientInfo = (patientId: string): Patient | null => {
    return getUserById(patientId) as Patient | null;
  };

  const getStatusBadge = (status: Appointment['status']) => {
    const statusClasses = {
      scheduled: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
      completed: 'bg-green-500/20 text-green-300 border border-green-500/30',
      cancelled: 'bg-red-500/20 text-white border border-red-500/30',
    };
    return <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusClasses[status]}`}>{status}</span>;
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">My Appointments</h2>
        <div className="flex items-center gap-2">
          <label className="text-white font-medium">Filter by status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target border border-gray-300 rounded text-base"
          >
            <option value="all">All</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {appointments.length > 0 ? (
        <div className="flex flex-col gap-4">
          {appointments.map(appointment => {
            const patient = getPatientInfo(appointment.patientId);
            return (
              <div key={appointment.id} className="glass-diamond p-6 rounded-lg shadow-md flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white text-lg font-semibold m-0">{getPatientName(appointment.patientId)}</h4>
                    {getStatusBadge(appointment.status)}
                  </div>
                  {patient && (
                    <div className="my-2 py-2 border-t border-b border-red-500/30">
                      <p className="my-1 text-white text-sm"><strong>Phone:</strong> {patient.phoneNumber}</p>
                      {patient.medicalHistory && (
                        <p className="my-1 text-white text-sm"><strong>Medical History:</strong> {patient.medicalHistory}</p>
                      )}
                    </div>
                  )}
                  <p className="text-white font-medium my-2">
                    {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-white my-1">Time: {appointment.appointmentTime}</p>
                  <p className="text-white mt-2"><strong>Reason:</strong> {appointment.reason}</p>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  {appointment.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'completed')}
                        className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer text-sm hover:bg-green-600 transition-colors"
                      >
                        Mark Completed
                      </button>
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                        className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white border-none rounded cursor-pointer text-sm hover:bg-red-600 transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {appointment.status === 'completed' && (
                    <span className="text-green-500 font-medium text-sm">Appointment completed</span>
                  )}
                  {appointment.status === 'cancelled' && (
                    <span className="text-white0 font-medium text-sm">Appointment cancelled</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-white">
          <p>No appointments found.</p>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
