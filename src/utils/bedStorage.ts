import { Bed } from '../types';

const STORAGE_KEY = 'beds';

export const saveBed = (bed: Bed): void => {
  const beds = getBeds();
  const index = beds.findIndex(b => b.id === bed.id);
  if (index !== -1) {
    beds[index] = bed;
  } else {
    beds.push(bed);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(beds));
};

export const getBeds = (): Bed[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getBedsByDepartment = (department: string): Bed[] => {
  return getBeds().filter(b => b.department === department);
};

export const getAvailableBeds = (): Bed[] => {
  return getBeds().filter(b => b.status === 'available');
};

export const getBedsByStatus = (status: Bed['status']): Bed[] => {
  return getBeds().filter(b => b.status === status);
};

export const updateBed = (id: string, updates: Partial<Bed>): void => {
  const beds = getBeds();
  const index = beds.findIndex(b => b.id === id);
  if (index !== -1) {
    beds[index] = { ...beds[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(beds));
  }
};

export const deleteBed = (id: string): void => {
  const beds = getBeds().filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(beds));
};
