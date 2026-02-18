import React, { useState, useEffect } from 'react';
import { getAppointments } from '../../utils/appointmentStorage';
import { getUsersByRole } from '../../utils/storage';
import { Appointment } from '../../types';

const SystemReports: React.FC = () => {
  const [reportType, setReportType] = useState<'appointments' | 'users'>('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    setAppointments(getAppointments());
  }, []);

  const recentAppointments = appointments
    .sort((a, b) => new Date(`${b.appointmentDate}T${b.appointmentTime}`).getTime() - new Date(`${a.appointmentDate}T${a.appointmentTime}`).getTime())
    .slice(0, 10);

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setReportType('appointments')}
          className={`px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target rounded-lg transition-all font-semibold ${
            reportType === 'appointments'
              ? 'bg-diamond-red text-white shadow-lg shadow-red-500/50 animate-neon-pulse'
              : 'bg-black/30 backdrop-blur-sm text-white border border-red-500/30 hover:bg-black/40 hover:border-red-500/50'
          }`}
        >
          Appointments Report
        </button>
        <button
          onClick={() => setReportType('users')}
          className={`px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target rounded-lg transition-all font-semibold ${
            reportType === 'users'
              ? 'bg-diamond-red text-white shadow-lg shadow-red-500/50 animate-neon-pulse'
              : 'bg-black/30 backdrop-blur-sm text-white border border-red-500/30 hover:bg-black/40 hover:border-red-500/50'
          }`}
        >
          Users Report
        </button>
      </div>

      {reportType === 'appointments' && (
        <div className="glass-diamond rounded-lg shadow-md p-6">
          <h3 className="text-white mb-4 text-xl font-bold">Recent Appointments</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-red-500/30">
                  <th className="text-left p-3 text-white font-semibold">Date</th>
                  <th className="text-left p-3 text-white font-semibold">Time</th>
                  <th className="text-left p-3 text-white font-semibold">Status</th>
                  <th className="text-left p-3 text-white font-semibold">Reason</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map(appointment => (
                  <tr key={appointment.id} className="border-b border-red-500/20 hover:bg-black/20 transition-colors">
                    <td className="p-3 text-white">
                      {new Date(appointment.appointmentDate).toLocaleDateString()}
                    </td>
                    <td className="p-3 text-white">{appointment.appointmentTime}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-sm font-semibold ${
                        appointment.status === 'scheduled' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
                        appointment.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                        'bg-red-500/20 text-white border border-red-500/30'
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="p-3 text-white">{appointment.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {reportType === 'users' && (
        <div className="glass-diamond rounded-lg shadow-md p-6">
          <h3 className="text-white mb-4 text-xl font-bold">Users Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-diamond p-4 rounded-lg border border-red-500/20">
              <div className="text-2xl font-bold text-red-400 mb-1">{getUsersByRole('doctor').length}</div>
              <div className="text-white">Doctors</div>
            </div>
            <div className="glass-diamond p-4 rounded-lg border border-red-500/20">
              <div className="text-2xl font-bold text-red-400 mb-1">{getUsersByRole('nurse').length}</div>
              <div className="text-white">Nurses</div>
            </div>
            <div className="glass-diamond p-4 rounded-lg border border-red-500/20">
              <div className="text-2xl font-bold text-red-400 mb-1">{getUsersByRole('patient').length}</div>
              <div className="text-white">Patients</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemReports;
