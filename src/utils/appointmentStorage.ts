import { Appointment } from '../types';

export const saveAppointment = (appointment: Appointment): void => {
  const appointments = getAppointments();
  const existingIndex = appointments.findIndex(a => a.id === appointment.id);
  
  if (existingIndex >= 0) {
    appointments[existingIndex] = appointment;
  } else {
    appointments.push(appointment);
  }
  
  localStorage.setItem('appointments', JSON.stringify(appointments));
};

export const getAppointments = (): Appointment[] => {
  return JSON.parse(localStorage.getItem('appointments') || '[]');
};

export const getAppointmentById = (id: string): Appointment | undefined => {
  const appointments = getAppointments();
  return appointments.find(a => a.id === id);
};

export const getAppointmentsByPatientId = (patientId: string): Appointment[] => {
  const appointments = getAppointments();
  return appointments.filter(a => a.patientId === patientId);
};

export const getAppointmentsByDoctorId = (doctorId: string): Appointment[] => {
  const appointments = getAppointments();
  return appointments.filter(a => a.doctorId === doctorId);
};

export const deleteAppointment = (id: string): void => {
  const appointments = getAppointments();
  const filtered = appointments.filter(a => a.id !== id);
  localStorage.setItem('appointments', JSON.stringify(filtered));
};

export const updateAppointmentStatus = (id: string, status: Appointment['status']): void => {
  const appointments = getAppointments();
  const appointment = appointments.find(a => a.id === id);
  if (appointment) {
    appointment.status = status;
    saveAppointment(appointment);
  }
};
