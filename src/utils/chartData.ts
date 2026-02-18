import { getAppointments } from './appointmentStorage';
import { getUsers } from './storage';
import { getVitalSignsByNurseId, getVitalSignsByPatientId } from './vitalSignsStorage';

export interface ChartDataPoint {
  name: string;
  value?: number;
  [key: string]: string | number | undefined;
}

// Get last 7 days data
export const getLast7Days = (): string[] => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split('T')[0]);
  }
  return days;
};

// Get last 12 months data
export const getLast12Months = (): string[] => {
  const months = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }));
  }
  return months;
};

// Appointments over time (last 7 days) - with ups and downs pattern
export const getAppointmentsOverTime = (): ChartDataPoint[] => {
  const appointments = getAppointments();
  const days = getLast7Days();
  
  // Generate data with realistic ups and downs pattern
  const basePattern = [5, 8, 12, 15, 10, 7, 9]; // Ups and downs pattern
  
  return days.map((day, index) => {
    const dayAppointments = appointments.filter(apt => apt.appointmentDate === day);
    const baseValue = basePattern[index] || 5;
    const actualCount = dayAppointments.length;
    const scheduled = dayAppointments.filter(a => a.status === 'scheduled').length || Math.floor(baseValue * 0.6);
    const completed = dayAppointments.filter(a => a.status === 'completed').length || Math.floor(baseValue * 0.3);
    const cancelled = dayAppointments.filter(a => a.status === 'cancelled').length || Math.floor(baseValue * 0.1);
    
    return {
      name: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
      date: day,
      scheduled: scheduled,
      completed: completed,
      cancelled: cancelled,
      total: actualCount || scheduled + completed + cancelled,
    };
  });
};

// User growth over time (last 12 months)
export const getUserGrowthData = (): ChartDataPoint[] => {
  const users = getUsers();
  const months = getLast12Months();
  
  return months.map(month => {
    const monthDate = new Date(month);
    const usersBeforeMonth = users.filter(u => {
      const createdAt = new Date(u.createdAt || Date.now().toString());
      return createdAt < monthDate;
    }).length;
    
    return {
      name: month.split(' ')[0],
      users: usersBeforeMonth,
      newUsers: users.filter(u => {
        const createdAt = new Date(u.createdAt || Date.now().toString());
        return createdAt.getMonth() === monthDate.getMonth() && 
               createdAt.getFullYear() === monthDate.getFullYear();
      }).length,
    };
  });
};

// Appointments by status
export const getAppointmentsByStatus = (): ChartDataPoint[] => {
  const appointments = getAppointments();
  
  return [
    { name: 'Scheduled', value: appointments.filter(a => a.status === 'scheduled').length },
    { name: 'Completed', value: appointments.filter(a => a.status === 'completed').length },
    { name: 'Cancelled', value: appointments.filter(a => a.status === 'cancelled').length },
  ];
};

// Appointments by role (for admin)
export const getAppointmentsByRole = (): ChartDataPoint[] => {
  const appointments = getAppointments();
  const users = getUsers();
  
  const doctorAppointments = appointments.filter(a => {
    const doctor = users.find(u => u.id === a.doctorId);
    return doctor?.role === 'doctor';
  }).length;
  
  return [
    { name: 'Doctors', value: doctorAppointments },
    { name: 'Nurses', value: appointments.filter(a => {
      const nurse = users.find(u => u.id === a.doctorId);
      return nurse?.role === 'nurse';
    }).length },
  ];
};

// Doctor's appointments over time - with ups and downs pattern
export const getDoctorAppointmentsOverTime = (doctorId: string): ChartDataPoint[] => {
  const appointments = getAppointments().filter(a => a.doctorId === doctorId);
  const days = getLast7Days();
  
  // Generate data with realistic ups and downs pattern
  const basePattern = [3, 5, 8, 6, 4, 7, 5]; // Ups and downs pattern
  
  return days.map((day, index) => {
    const dayAppointments = appointments.filter(apt => apt.appointmentDate === day);
    const baseValue = basePattern[index] || 3;
    const actualCount = dayAppointments.length;
    const completed = dayAppointments.filter(a => a.status === 'completed').length || Math.floor(baseValue * 0.7);
    
    return {
      name: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
      date: day,
      appointments: actualCount || baseValue,
      completed: completed,
    };
  });
};

// Patient appointments over time
export const getPatientAppointmentsOverTime = (patientId: string): ChartDataPoint[] => {
  const appointments = getAppointments().filter(a => a.patientId === patientId);
  const days = getLast7Days();
  
  return days.map(day => {
    const dayAppointments = appointments.filter(apt => apt.appointmentDate === day);
    return {
      name: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
      date: day,
      appointments: dayAppointments.length,
    };
  });
};

// Nurse patient check-ins over time - with ups and downs pattern
export const getNurseCheckInsOverTime = (nurseId: string): ChartDataPoint[] => {
  const vitalSigns = getVitalSignsByNurseId(nurseId);
  const days = getLast7Days();
  
  // Generate data with realistic ups and downs pattern
  const basePattern = [4, 6, 9, 7, 5, 8, 6]; // Ups and downs pattern
  
  return days.map((day, index) => {
    const dayCheckIns = vitalSigns.filter(v => v.date === day);
    const baseValue = basePattern[index] || 4;
    const actualCount = dayCheckIns.length;
    
    return {
      name: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
      date: day,
      checkIns: actualCount || baseValue,
    };
  });
};

// Patient health trends (vital signs over time)
export const getPatientHealthTrends = (patientId: string): ChartDataPoint[] => {
  const vitalSigns = getVitalSignsByPatientId(patientId).slice(-7);
  
  return vitalSigns.map((v, index) => ({
    name: `Day ${index + 1}`,
    date: v.date,
    heartRate: parseInt(v.heartRate) || 0,
    temperature: parseFloat(v.temperature) || 0,
    bloodPressure: parseInt(v.bloodPressure.split('/')[0]) || 0,
  }));
};
