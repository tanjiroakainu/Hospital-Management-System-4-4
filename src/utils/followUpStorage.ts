import { FollowUpAppointment } from '../types';

const STORAGE_KEY = 'followUpAppointments';

export const saveFollowUp = (followUp: FollowUpAppointment): void => {
  const followUps = getFollowUps();
  followUps.push(followUp);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(followUps));
};

export const getFollowUps = (): FollowUpAppointment[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getFollowUpsByPatientId = (patientId: string): FollowUpAppointment[] => {
  return getFollowUps().filter(f => f.patientId === patientId);
};

export const getFollowUpsByDoctorId = (doctorId: string): FollowUpAppointment[] => {
  return getFollowUps().filter(f => f.doctorId === doctorId);
};

export const updateFollowUp = (id: string, updates: Partial<FollowUpAppointment>): void => {
  const followUps = getFollowUps();
  const index = followUps.findIndex(f => f.id === id);
  if (index !== -1) {
    followUps[index] = { ...followUps[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(followUps));
  }
};

export const deleteFollowUp = (id: string): void => {
  const followUps = getFollowUps().filter(f => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(followUps));
};
