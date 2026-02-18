import { PatientDischarge } from '../types';

const STORAGE_KEY = 'patientDischarges';

export const saveDischarge = (discharge: PatientDischarge): void => {
  const discharges = getDischarges();
  discharges.push(discharge);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(discharges));
};

export const getDischarges = (): PatientDischarge[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getDischargesByPatientId = (patientId: string): PatientDischarge[] => {
  return getDischarges().filter(d => d.patientId === patientId);
};

export const updateDischarge = (id: string, updates: Partial<PatientDischarge>): void => {
  const discharges = getDischarges();
  const index = discharges.findIndex(d => d.id === id);
  if (index !== -1) {
    discharges[index] = { ...discharges[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(discharges));
  }
};

export const deleteDischarge = (id: string): void => {
  const discharges = getDischarges().filter(d => d.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(discharges));
};
