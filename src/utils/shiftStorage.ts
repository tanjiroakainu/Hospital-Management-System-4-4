import { Shift } from '../types';

export const saveShift = (shift: Shift): void => {
  const shifts = getShifts();
  const existingIndex = shifts.findIndex(s => s.id === shift.id);
  
  if (existingIndex >= 0) {
    shifts[existingIndex] = shift;
  } else {
    shifts.push(shift);
  }
  
  localStorage.setItem('shifts', JSON.stringify(shifts));
};

export const getShifts = (): Shift[] => {
  return JSON.parse(localStorage.getItem('shifts') || '[]');
};

export const getShiftsByNurseId = (nurseId: string): Shift[] => {
  const shifts = getShifts();
  return shifts.filter(s => s.nurseId === nurseId);
};

export const getShiftsByDate = (date: string): Shift[] => {
  const shifts = getShifts();
  return shifts.filter(s => s.startDate === date || s.endDate === date);
};

export const deleteShift = (id: string): void => {
  const shifts = getShifts();
  const filtered = shifts.filter(s => s.id !== id);
  localStorage.setItem('shifts', JSON.stringify(filtered));
};
