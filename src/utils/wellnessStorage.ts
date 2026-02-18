import { WellnessEntry } from '../types';

const STORAGE_KEY = 'wellnessEntries';

export const saveWellnessEntry = (entry: WellnessEntry): void => {
  const entries = getWellnessEntries();
  const existingIndex = entries.findIndex(e => e.id === entry.id);
  
  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.push(entry);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const getWellnessEntries = (): WellnessEntry[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getWellnessEntriesByPatientId = (patientId: string): WellnessEntry[] => {
  return getWellnessEntries().filter(e => e.patientId === patientId);
};

export const deleteWellnessEntry = (id: string): void => {
  const entries = getWellnessEntries();
  const filtered = entries.filter(e => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
