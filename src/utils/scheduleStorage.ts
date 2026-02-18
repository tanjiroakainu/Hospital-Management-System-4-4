import { DoctorSchedule } from '../types';

export const saveSchedule = (schedule: DoctorSchedule): void => {
  const schedules = getSchedules();
  const existingIndex = schedules.findIndex(s => s.id === schedule.id);
  
  if (existingIndex >= 0) {
    schedules[existingIndex] = schedule;
  } else {
    schedules.push(schedule);
  }
  
  localStorage.setItem('doctorSchedules', JSON.stringify(schedules));
};

export const getSchedules = (): DoctorSchedule[] => {
  return JSON.parse(localStorage.getItem('doctorSchedules') || '[]');
};

export const getSchedulesByDoctorId = (doctorId: string): DoctorSchedule[] => {
  const schedules = getSchedules();
  return schedules.filter(s => s.doctorId === doctorId && s.isAvailable);
};

export const deleteSchedule = (id: string): void => {
  const schedules = getSchedules();
  const filtered = schedules.filter(s => s.id !== id);
  localStorage.setItem('doctorSchedules', JSON.stringify(filtered));
};
