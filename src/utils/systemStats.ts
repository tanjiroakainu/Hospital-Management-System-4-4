import { getUsers, getUsersByRole } from './storage';
import { getAppointments } from './appointmentStorage';
import { SystemStats } from '../types';

export const getSystemStats = (): SystemStats => {
  const users = getUsers();
  const appointments = getAppointments();
  
  return {
    totalUsers: users.length,
    totalAppointments: appointments.length,
    totalDoctors: getUsersByRole('doctor').length,
    totalNurses: getUsersByRole('nurse').length,
    totalPatients: getUsersByRole('patient').length,
    scheduledAppointments: appointments.filter(a => a.status === 'scheduled').length,
    completedAppointments: appointments.filter(a => a.status === 'completed').length,
    cancelledAppointments: appointments.filter(a => a.status === 'cancelled').length,
  };
};
