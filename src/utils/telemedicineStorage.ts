import { TelemedicineSession } from '../types';

const STORAGE_KEY = 'telemedicineSessions';

export const saveTelemedicineSession = (session: TelemedicineSession): void => {
  const sessions = getTelemedicineSessions();
  const existingIndex = sessions.findIndex(s => s.id === session.id);
  
  if (existingIndex >= 0) {
    sessions[existingIndex] = session;
  } else {
    sessions.push(session);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
};

export const getTelemedicineSessions = (): TelemedicineSession[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getTelemedicineSessionsByDoctorId = (doctorId: string): TelemedicineSession[] => {
  return getTelemedicineSessions().filter(s => s.doctorId === doctorId);
};

export const getTelemedicineSessionsByPatientId = (patientId: string): TelemedicineSession[] => {
  return getTelemedicineSessions().filter(s => s.patientId === patientId);
};

export const updateTelemedicineSessionStatus = (id: string, status: TelemedicineSession['status']): void => {
  const sessions = getTelemedicineSessions();
  const session = sessions.find(s => s.id === id);
  if (session) {
    session.status = status;
    saveTelemedicineSession(session);
  }
};

export const deleteTelemedicineSession = (id: string): void => {
  const sessions = getTelemedicineSessions();
  const filtered = sessions.filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
