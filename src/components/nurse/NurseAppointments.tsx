import React, { useState, useEffect } from 'react';
import { Appointment, Patient, Doctor } from '../../types';
import { getAppointments } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const NurseAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    loadAppointments();
  }, [filterStatus]);

  const loadAppointments = () => {
    let allAppointments = getAppointments();
    
    if (filterStatus !== 'all') {
      allAppointments = allAppointments.filter(apt => apt.status === filterStatus);
    }

    setAppointments(allAppointments.sort((a, b) => {
      const dateA = new Date(`${a.appointmentDate}T${a.appointmentTime}`);
      const dateB = new Date(`${b.appointmentDate}T${b.appointmentTime}`);
      return dateB.getTime() - dateA.getTime();
    }));
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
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

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">All Appointments</h2>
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
            const patient = getUserById(appointment.patientId) as Patient;
            return (
              <div key={appointment.id} className="glass-diamond p-6 rounded-lg shadow-md">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-white text-lg font-semibold m-0">{getPatientName(appointment.patientId)}</h4>
                    {getStatusBadge(appointment.status)}
                  </div>
                  <p className="text-blue-500 font-medium my-2">Doctor: {getDoctorName(appointment.doctorId)}</p>
                  {patient && (
                    <div className="my-2 py-2 border-t border-b border-red-500/30">
                      <p className="my-1 text-white text-sm"><strong>Phone:</strong> {patient.phoneNumber}</p>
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

export default NurseAppointments;
